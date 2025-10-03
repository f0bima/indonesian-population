import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartDataset,
  SubTitle,
  type ChartOptions,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  SubTitle
);

type Props = {
  provincies: string[];
  subtitle?: string;
  dataset: ChartDataset<"bar", number[]>[];
};

const IndonesiaPopulationChart = (props: Props) => {
  const options: ChartOptions<"bar"> = {
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: "Indonesia Population Chart",
      },
      subtitle: {
        display: !!props.subtitle,
        text: props.subtitle,
        color: "#666",
        font: {
          size: 14,
          style: "italic",
        },
        padding: {
          top: 5,
          bottom: 10,
        },
      },
    },
    responsive: true,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
    hoverBackgroundColor: "#fff",
  };

  const data: ChartData<"bar", number[], string> = {
    labels: props.provincies,
    datasets: props.dataset,
  };
  return <Bar options={options} data={data} />;
};

export default IndonesiaPopulationChart;
