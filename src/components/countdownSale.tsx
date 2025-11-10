import { useEffect, useState } from "react";

type countDownProps = {
  initialCount: number;
};
const CountdownSale = ({ initialCount }: countDownProps) => {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count - 1);
    }, 1000);

    return () => clearInterval(timer);
  });

  return <div>sale ending on : {count}</div>;
};

export default CountdownSale;
