import { Poppins } from 'next/font/google';
import Chart from "./chart";

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900']
});

export default function Home() {
  return (
    <div className={poppins.className}>
      <h1>Hello World!</h1>
      <Chart />
    </div>
  );
}
