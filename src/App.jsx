import React, { useState, Suspense, lazy, memo } from 'react';

const HeavyUI = memo(() => {
  console.log("💎 HeavyComponent rendered (This should only happen once!)");
  
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#146197ff', 
      border: '2px solid #2196f3',
      borderRadius: '8px',
      marginTop: '20px' 
    }}>
      <h3>I am a Heavy UI Section</h3>
      <p>I was loaded lazily and I am memoized to stay efficient.</p>
    </div>
  );
});

// 2. Simulating Lazy Loading from a single file
// We create a promise that resolves the HeavyUI component after a delay
const LazyHeavyComponent = lazy(() => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ default: HeavyUI }), 1500); // 1.5s delay
  });
});

// 3. Parent Component
const PerformanceApp = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>React Optimization Dashboard</h1>
      
      <div style={{ 
        background: '#530b80ff', 
        padding: '20px', 
        display: 'inline-block', 
        borderRadius: '10px' 
      }}>
        <h2>Counter: {count}</h2>
        <button 
          onClick={() => setCount(count + 1)}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Increment Counter
        </button>
      </div>

      <div style={{ marginTop: '40px' }}>
        {/* Suspense handles the loading state of the lazy component */}
        <Suspense fallback={
          <div style={{ color: '#7c1f1fff', fontStyle: 'italic' }}>
            📦 Fetching Heavy UI... (1.5s delay simulated)
          </div>
        }>
          <LazyHeavyComponent />
        </Suspense>
      </div>

      <footer style={{ marginTop: '40px', fontSize: '0.9rem', color: '#750a0aff' }}>
        <strong>Observation:</strong> Open the Console. 
        When you click the counter, the parent re-renders, but the "HeavyComponent" does not.
      </footer>
    </div>
  );
};

export default PerformanceApp;
