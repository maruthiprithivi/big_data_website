import Exercise from './Exercise.jsx';
import exercise from './exercises/kafka.json';

export default function KafkaExercise() {
  return <Exercise key="kafka" exercise={exercise} />;
}
