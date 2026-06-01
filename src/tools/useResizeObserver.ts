export const useResizeObserver = (el:Element, callback:ResizeObserverCallback) => {
  // 创建观察器实例
  const resizeObserver = new ResizeObserver(entries => {
    callback(entries, resizeObserver);
  });
  resizeObserver.observe(el);
}
