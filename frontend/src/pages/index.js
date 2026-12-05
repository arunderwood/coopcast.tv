import Layout from "../components/layout"

import * as React from "react"

const IndexPage = () => {
  return (<Layout>
    <main className="page">
      <h1 className="heading">
        CoopCast.tv
        <br />
        <span className="heading-accent">🐔🐔🐔🐔🐔🐔</span>
      </h1>
      <div className="video-container">
        <div className="stream-placeholder">
          <span className="stream-placeholder-icon" aria-hidden="true">📺</span>
          <p className="stream-placeholder-title">Stream offline</p>
          <p className="stream-placeholder-text">
            The live coop cam is taking a break while we build a new coop.
            The stream may return once the flock moves in. 🛠️🐣
          </p>
        </div>
      </div>
    </main>
  </Layout>
  )
}

export default IndexPage

export function Head() {

  const emojiFavicon = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="1em" font-size="100" font-family="sans-serif">🐔</text></svg>`

  return (
    <>
      <title>CoopCast.tv</title>
      <meta name="description" content="The chicken coop live stream is on break while a new coop is built. Meet our flock and explore their family tree." />
      <link rel="icon" href={emojiFavicon} />
    </>
  )
}
