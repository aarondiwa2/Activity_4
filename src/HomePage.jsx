import { useEffect } from 'react'

function HomePage() {
  useEffect(() => {
    document.title = 'Home'
  }, [])

  return (
    <div className="page-container">
        <h1>Home Page</h1>
        <h3>Conditional Rendering</h3>
        <p>Conditional rendering is a web development technique where different UI 
            elements or components are displayed based on specific conditions, such 
            as user state, data availability, or application logic. It functions like 
            an "on/off switch" for parts of your interface, ensuring users only see what 
            is relevant to them at a given moment.</p>
        <h3>useEffects</h3>
        <p>In React, the useEffect hook allows you to perform side effects in functional 
            components—essentially anything that happens "outside" the normal rendering 
            process. This includes tasks like fetching data from an API, manually changing 
            the DOM, or setting up subscriptions.</p>
            <h3>React Components (BrowserRouter, Routes, Route, Link)
</h3>
            <p>In React Router, these four components work together to manage navigation
                 in a Single Page Application (SPA) without reloading the page.</p>
                 <ul>
                    <li><strong>BrowserRouter:</strong> This component wraps your entire 
                    application and provides the routing context. It uses the HTML5 history API to keep your UI in sync with the URL.</li>
                    <li><strong>Routes:</strong> This component defines the routing paths and maps them to specific components.</li>
                    <li><strong>Route:</strong> This component defines a single route and maps it to a specific component.</li>
                    <li><strong>Link:</strong> This component creates navigational links that allow users to navigate between different routes in your application.</li>
                 </ul>
    </div>
  )
}

export default HomePage