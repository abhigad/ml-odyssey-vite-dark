import React, { useEffect, useRef, useState } from 'react'

type Concept = {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
}

type Props = { concept: Concept }

export default function CodePlayground({ concept }: Props){
  const [output, setOutput] = useState<string>('')
  const workerRef = useRef<Worker | null>(null)
  const codeRef = useRef<HTMLPreElement | null>(null)

  useEffect(()=> {
    if(!workerRef.current){
      workerRef.current = new Worker('/pyodideWorker.js')
      workerRef.current.onmessage = (e) => {
        const {type, result, error} = e.data as any
        if(type === 'result') setOutput(String(result))
        if(type === 'error') setOutput(String(error))
      }
    }
  },[])

  const runCode = () => {
    setOutput('Running... (pyodide may load packages the first time)')
    workerRef.current?.postMessage({type:'run', code: concept.code})
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(concept.code)
    alert('Code copied to clipboard')
  }

  useEffect(()=> {
    if((window as any).Prism && codeRef.current){
      (window as any).Prism.highlightElement(codeRef.current)
    }
  }, [concept])

  return (
    <div className="p-4 bg-gray-800 rounded mt-8 border border-gray-700">
      
	  <h3 className="font-bold text-lg mb-2">{concept.title}</h3>
      
	  <div className="prose mb-4 text-gray-300">
        <p>{concept.description}</p>
      </div>
      
	  <div className="flex gap-3 mb-2">
        <button onClick={runCode} className="px-3 py-1 bg-green-600 text-white rounded">Run (Pyodide)</button>
        <button onClick={copyCode} className="px-3 py-1 bg-blue-600 text-white rounded">Copy</button>
      </div>
      
	  <h4 className="font-semibold mb-2 text-gray-200">Python Example</h4>
      <pre ref={codeRef} className="language-python bg-black text-green-200 p-4 rounded whitespace-pre-wrap">{concept.code}</pre>
      <h4 className="font-semibold mt-4 mb-2 text-gray-200">Output</h4>
      <pre className="bg-black text-green-200 p-3 rounded whitespace-pre-wrap">{output}</pre>
    </div>
     )}

