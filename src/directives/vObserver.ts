import { useResizeObserver } from '@/tools/index'
const observerMap = new WeakMap<Element, ResizeObserver>();
import type { Directive } from 'vue'
export type ObserverDirective = Directive<HTMLElement, string>
declare module 'vue' {
  export interface ComponentCustomProperties {
    vObserver: ObserverDirective
  }
}
export const vObserver = {
  mounted: (el:Element, binding:any ) => {
    useResizeObserver(el, (enentries, observer)=>{
      const callback = binding.value;
      const arg = binding.arg;
      if ( callback ) {
        callback(enentries, observer);
      }
      observerMap.set(el, observer)
    });
  },
  beforeUpdate(el:Element){
    const observer = observerMap.get(el);
    if ( observer ) {
      observer.unobserve(el);
    }
  },
  beforeUnmount(el:Element) {
    const observer = observerMap.get(el);
    if ( observer ) {
      observer.unobserve(el);
    }
  }
} satisfies ObserverDirective