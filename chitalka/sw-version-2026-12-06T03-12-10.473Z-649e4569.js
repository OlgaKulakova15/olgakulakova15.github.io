self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-06T03:12:10.473Z-649e4569")
        })