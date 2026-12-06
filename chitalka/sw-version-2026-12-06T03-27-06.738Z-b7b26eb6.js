self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-06T03:27:06.738Z-b7b26eb6")
        })