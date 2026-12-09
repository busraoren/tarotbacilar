/** Her yorumun altında görünmesi gereken zorunlu not. */
export default function AiNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-base text-sand-300 ${className}`}>
      Yorumlar yapay zekâ ile üretilir ve eğlence amaçlıdır.
    </p>
  );
}
