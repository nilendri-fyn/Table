import { lazy, Suspense } from "react";
import FallBack from "./component/FallBack";

const ProductTable = lazy(() => import("../src/component/ProductTable"));
function App() {
  return (
    <>
      <Suspense fallback={<FallBack />}>
        <ProductTable />
      </Suspense>
    </>
  );
}

export default App;
