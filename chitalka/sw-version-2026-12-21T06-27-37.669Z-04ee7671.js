self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-21T06:27:37.669Z-04ee7671")
        })