self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-06T04:14:00.832Z-dcdfa718")
        })