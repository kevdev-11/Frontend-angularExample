import './style.css'
// import typescriptLogo from './typescript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.ts'
// import './fundamentals/destructure.ts'
// import './fundamentals/examples.ts'
import './fundamentals/desestruct-arguments';
import './fundamentals/classObjBetter'
import './fundamentals/composer'
import { brand } from './fundamentals/composer';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>${brand}</h1>
  </div>
`

// setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
