import { motion } from 'framer-motion';
import { RatingChart } from './charts/RatingChart';
import { RankChart } from './charts/RankChart';
import { GrowthChart } from './charts/GrowthChart';
import { CitiesChart } from './charts/CitiesChart';

interface Props {
  stepIndex: number;
  chartHeight: number;
  isMobile: boolean;
}

export function ChartPanel({ stepIndex, chartHeight, isMobile }: Props) {
  return (
    <motion.div
      className="glass-card"
      style={{ padding: '20px', flex: '1.4', minWidth: 0 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {stepIndex === 0 && <RatingChart height={chartHeight} />}
      {stepIndex === 1 && <RankChart height={chartHeight} isMobile={isMobile} />}
      {stepIndex === 2 && <GrowthChart height={chartHeight} isMobile={isMobile} />}
      {stepIndex === 3 && <CitiesChart height={chartHeight} isMobile={isMobile} />}
    </motion.div>
  );
}
