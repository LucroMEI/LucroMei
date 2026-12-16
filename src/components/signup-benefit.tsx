import { CheckCircle2 } from "lucide-react";

const AFTER_SIGNUP = [
  "Tire foto do comprovante e veja quanto sobrou no mês",
  "Lembrete do DAS",
];

/** O que a pessoa ganha logo depois de criar a conta. Sem números de exemplo. */
export function SignupBenefit({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full text-left ${className}`}>
      <p className="text-sm font-bold text-slate-900">Depois de criar a conta</p>
      <ul className="mt-1.5 space-y-1">
        {AFTER_SIGNUP.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-slate-800"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
              strokeWidth={2.5}
              aria-hidden
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs font-semibold leading-snug text-emerald-800">
        14 dias grátis, sem cartão, sem cobrança automática.
        <br />
        Menos de 1 minuto, só e-mail e senha.
      </p>
    </div>
  );
}
