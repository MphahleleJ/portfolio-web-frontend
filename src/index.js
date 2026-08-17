import React from "react";
import ReactDOM from 'react-dom/client'
import App from "./App";
import { TestimonialsContextProvider } from "./context/TestimonialContext";
import { ContentContextProvider } from "./context/ContentContext"

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
        <TestimonialsContextProvider>
            <ContentContextProvider>
            <App />
            </ContentContextProvider>
        </TestimonialsContextProvider>

    </React.StrictMode>
)