import { useState } from 'react'

function App() {

  const [result, setResult] = useState('')

  const runAgent = async () => {

    const res = await fetch('http://localhost:8000/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        business: '电商运营'
      })
    })

    const data = await res.json()

    setResult(JSON.stringify(data, null, 2))
  }

  return (
    <div style={{padding: 40}}>
      <h1>Multi-Agent Ops MVP</h1>

      <button onClick={runAgent}>
        运行 AI Agent
      </button>

      <pre>
        {result}
      </pre>
    </div>
  )
}

export default App