importScripts('https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js');
let pyodideReadyPromise = loadPyodide({indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/'});

self.onmessage = async (e) => {
  const {type, code} = e.data;
  if (type === 'run') {
    const pyodide = await pyodideReadyPromise;
    try {
      await pyodide.loadPackage(['numpy','scikit-learn','scipy']);
    } catch(err){
      // ignore
    }
    try {
      const result = await pyodide.runPythonAsync(code);
      self.postMessage({type:'result', result: String(result)});
    } catch(err){
      self.postMessage({type:'error', error: String(err)});
    }
  }
};
