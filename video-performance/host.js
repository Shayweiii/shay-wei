(() => {
  const moduleUrl = new URL('./dialog.js', document.currentScript.src);
  const dataUrl = new URL('./snapshot.json', document.currentScript.src);
  moduleUrl.search = dataUrl.search = new URL(document.currentScript.src).search;
  let importPromise;
  window.setupVideoPerformance = iframe => {
    let dialog, disposed = false, pending, saved;
    const loadData = async () => {
      const response = await fetch(dataUrl, {cache:'no-cache'});
      if (!response.ok) throw new Error('Unable to load video statistics');
      const data = await response.json();
      return {...data, platforms:data.platforms.map(item => ({...item,
        evidenceUrl:item.evidenceUrl ? new URL(item.evidenceUrl, response.url).href : null
      }))};
    };
    const open = async () => {
      if (disposed || pending) return;
      const request = pending = {};
      try {
        const component = await (importPromise ||= import(moduleUrl.href));
        if (pending !== request) return;
        dialog ||= component.createVideoPerformanceDialog({loadData,
          onOpen() {
            const scroll = window.portfolioScroll;
            saved = {scroll, y:scroll?.scroll ?? scrollY, stopped:scroll?.isStopped};
            scroll?.stop();
          },
          onClose() {
            if (!saved) return;
            const {scroll,y,stopped} = saved; saved = null;
            if (disposed) return;
            if (scroll && scroll === window.portfolioScroll) {
              scroll.scrollTo(y, {immediate:true, force:true});
              if (!stopped && iframe.isConnected) scroll.start();
            }
          }
        });
        void dialog.open(iframe.contentDocument?.activeElement);
      } catch (error) {
        if (pending !== request) return;
        console.error('Video performance dialog could not open', error);
        window.alert('The video data could not be loaded. Please reload the page and try again.');
      } finally {
        if (pending === request) pending = null;
      }
    };
    return {
      open,
      close() { pending = null; dialog?.close(); },
      destroy() { disposed = true; pending = null; dialog?.destroy(); }
    };
  };
})();

