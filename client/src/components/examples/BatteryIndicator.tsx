import BatteryIndicator from '../BatteryIndicator';

export default function BatteryIndicatorExample() {
  return <BatteryIndicator percentage={85} isCharging={false} timeRemaining="3:45" />;
}
