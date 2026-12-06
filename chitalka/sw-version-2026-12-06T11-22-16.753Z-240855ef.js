self.addEventListener('message', event => {
          if (event.data === 'chitalka-build') event.ports[0]?.postMessage("2026-12-06T11:22:16.753Z-240855ef")
        })