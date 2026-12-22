import type { LanguageEngine } from '../LanguageEngine';
import { TraceRecorder } from '../TraceRecorder';
import type { Trace } from '../types';

export class JavascriptEngine implements LanguageEngine {
    language = 'javascript';

    async execute(code: string, input: (number | string)[]): Promise<Trace> {
        const recorder = new TraceRecorder();
        
        // Create a Proxy around the array to trap operations
        const proxiedArray = new Proxy([...input], {
            get(target, prop, receiver) {
                if (typeof prop === 'string') {
                    const index = Number(prop);
                    if (!isNaN(index)) {
                        // Index access
                    }
                }
                return Reflect.get(target, prop, receiver);
            },
            set(target, prop, value, receiver) {
                if (typeof prop === 'string') {
                    const index = Number(prop);
                    if (!isNaN(index)) {
                        recorder.set(index, value);
                    }
                }
                return Reflect.set(target, prop, value, receiver);
            }
        });

        // We need a more sophisticated Proxy to handle 'swap' detection or we simply expose a 'swap' function.
        // To strictly follow "User writes native code", they would write:
        // let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
        // This results in: read i, read j, set i, set j.
        // Our TraceManager treats 'set' as an overwrite. This works visually!
        // It might not look like a simultaneous swap, but it is accurate.
        
        // However, for comparisons, we need to know when they happen.
        // Native JS doesn't trigger a trap for 'greater than' operator.
        // We can only trap the READ of the values.
        
        // Option A: Expose a hidden 'compare(i, j)' helper the user SHOULD use? (Breaks "native" feel)
        // Option B: User uses `arr.compare(i, j)`? 
        // Option C: We just highlight on read. 
        // Let's go with Option C for "Pure JS" feel.
        // Reads will highlight the bar briefly.
        
        const context = {
            input: proxiedArray,
            // Expose a helper for explicit swaps if they want smooth animation
            swap: (i: number, j: number) => {
                recorder.swap(i, j, proxiedArray[i], proxiedArray[j]);
                const temp = proxiedArray[i];
                proxiedArray[i] = proxiedArray[j];
                proxiedArray[j] = temp;
            },
            // Helper for explicit comparison highlight
            compare: (i: number, j: number) => {
                recorder.compare(i, j);
                const a = proxiedArray[i];
                const b = proxiedArray[j];
                if (typeof a === 'number' && typeof b === 'number') {
                    return a - b;
                }
                // String comparison
                if (a < b) return -1;
                if (a > b) return 1;
                return 0;
            },
            
            // Graph/Tree Ops
            addNode: (id: string, value: any, x?: number, y?: number, color?: string) => recorder.addNode(id, value, x, y, color),
            addEdge: (source: string, target: string, id?: string) => recorder.addEdge(source, target, id || `${source}-${target}`),
            removeEdge: (id: string) => recorder.removeEdge(id),
            highlightNode: (id: string) => recorder.highlightNode(id),
            markSorted: (index: number) => recorder.markSorted(index),
            setVar: (name: string, value: any) => recorder.setVar(name, value),

            log: console.log
        };

        // Wrap execution
        const keys = Object.keys(context);
        const values = Object.values(context);
        const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        const func = new AsyncFunction(...keys, code);
        await func(...values);

        return recorder.getTrace();
    }
}
