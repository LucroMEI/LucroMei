import type { Metadata } from "next";
import Link from "next/link";
import { BlogShell, H2, H3, Ol, P, Ul } from "@/components/blog-shell";
import { getPost } from "@/lib/blog";
import { canonicalUrl, urlMetadata } from "@/lib/site";

const post = getPost("relatorio-mensal-mei")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  keywords: post.keywords,
  ...urlMetadata("/blog/relatorio-mensal-mei"),
};

const link = "font-semibold text-emerald-700 underline";

export default function RelatorioMensalMeiPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "pt-BR",
    mainEntityOfPage: canonicalUrl("/blog/relatorio-mensal-mei"),
    author: {
      "@type": "Organization",
      name: "LucroMEI",
      url: canonicalUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: "LucroMEI",
      url: canonicalUrl("/"),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogShell
        title={post.title}
        description={post.description}
        date={post.date}
        updated={post.updated}
      >
        <P>
          Saber quanto o seu MEI faturou no mês é mais simples do que parece: é
          só somar tudo o que você vendeu ou recebeu pelos seus serviços naquele
          mês, com ou sem nota fiscal. Esse total é o seu{" "}
          <strong>faturamento bruto mensal</strong>. Ele serve para preencher o
          relatório mensal do MEI, para acompanhar o limite anual e para fazer a
          declaração anual sem correria.
        </P>
        <P>
          Neste guia você vê, passo a passo, como descobrir o seu faturamento,
          como fazer a &quot;declaração de faturamento mensal&quot; (o relatório
          mensal) e quanto dá por mês o limite do MEI.
        </P>

        <H2>O que conta como faturamento do MEI</H2>
        <P>
          Faturamento é o <strong>valor bruto</strong> das vendas e serviços,
          antes de descontar despesas, taxas de maquininha ou impostos. Entram na
          conta:
        </P>
        <Ul
          items={[
            <>vendas e serviços com nota fiscal;</>,
            <>vendas e serviços sem nota fiscal;</>,
            <>valores recebidos por PIX, dinheiro, cartão ou transferência.</>,
          ]}
        />
        <P>
          Não entram as suas despesas (material, aluguel, combustível). Elas
          importam para saber o lucro, mas não diminuem o faturamento.
        </P>

        <H2>Como saber meu faturamento MEI, mês a mês</H2>
        <Ol
          items={[
            <>
              <strong>Junte tudo o que entrou no mês.</strong> Comprovantes de
              PIX, extrato da conta usada no negócio, recibos e notas emitidas.
            </>,
            <>
              <strong>Separe por tipo de receita:</strong> revenda de
              mercadorias, produtos fabricados por você ou prestação de serviços.
            </>,
            <>
              <strong>
                Dentro de cada tipo, separe o que teve nota fiscal e o que não
                teve.
              </strong>
            </>,
            <>
              <strong>Some.</strong> O resultado é o faturamento bruto do mês.
            </>,
            <>
              <strong>Some os meses do ano</strong> para saber quanto já faturou
              no ano e quanto falta para o limite.
            </>,
          ]}
        />
        <P>
          <strong>Exemplo</strong> só para ilustrar, com números redondos: uma
          manicure recebeu R$ 3.000 em serviços com nota e R$ 1.500 sem nota. O
          faturamento do mês dela foi R$ 4.500.
        </P>
        <P>
          <strong>Cuidado para não contar duas vezes:</strong> se o cliente pagou
          um serviço em duas partes (sinal e restante), vale o valor total do
          serviço, uma vez só.
        </P>

        <H2>Como fazer a declaração de faturamento mensal do MEI</H2>
        <P>
          Muita gente chama de &quot;declaração de faturamento mensal&quot; o{" "}
          <strong>Relatório Mensal de Receitas Brutas</strong>. É uma obrigação
          prevista em lei para o MEI, mas{" "}
          <strong>não precisa ser entregue a nenhum órgão</strong>. Você preenche
          e guarda.
        </P>
        <P>
          <strong>O que preencher:</strong> o total do mês separado em revenda de
          mercadorias, venda de produtos industrializados e prestação de
          serviços, cada um dividido entre &quot;com nota fiscal&quot; e
          &quot;sem nota fiscal&quot;.
        </P>
        <P>
          <strong>Prazo:</strong> até o dia 20 do mês seguinte. O relatório de
          novembro, por exemplo, vai até 20 de dezembro.
        </P>
        <P>
          <strong>Onde guardar:</strong> junto com as notas fiscais de compras e
          de vendas do mês, por no mínimo 5 anos. O modelo oficial está no{" "}
          <a
            href="https://www.gov.br/empresas-e-negocios/pt-br/empreendedor"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Portal do Empreendedor
          </a>{" "}
          (gov.br).
        </P>
        <P>
          <strong>Por que vale a pena:</strong> o relatório ajuda a acompanhar a
          média mensal de faturamento e facilita a declaração anual, que é a soma
          de todos os relatórios do ano. Mês sem vendas? O recomendado é manter o
          registro mesmo assim, com valor zero.
        </P>

        <H2>E a declaração anual (DASN-SIMEI)?</H2>
        <P>
          A declaração que o MEI <strong>entrega</strong> à Receita é a{" "}
          <strong>DASN-SIMEI</strong>, uma vez por ano, até 31 de maio. Nela você
          informa o faturamento bruto do ano anterior. Quem não teve faturamento
          também precisa entregar, informando R$ 0,00. Por isso o controle mês a
          mês faz tanta diferença: na hora da declaração anual, os números já
          estão prontos.
        </P>

        <H2>81 mil por ano dá quanto por mês?</H2>
        <P>
          Em 2026, o limite do MEI é de <strong>R$ 81.000 por ano</strong>, o que
          dá em média <strong>R$ 6.750 por mês</strong> (R$ 81.000 ÷ 12).
        </P>
        <P>
          Mas atenção: <strong>não é um limite mensal</strong>. Você pode faturar
          mais em um mês e menos em outro, desde que o total de janeiro a
          dezembro fique dentro do teto. Quem abriu o MEI no meio do ano tem
          limite proporcional: R$ 6.750 multiplicado pelos meses de atividade,
          contando o mês de abertura inteiro.
        </P>

        <H3>E a partir de 2027?</H3>
        <P>
          A Lei Complementar nº 238/2026 aumentou o limite do MEI para{" "}
          <strong>R$ 110 mil por ano a partir de 1º de janeiro de 2027</strong>{" "}
          (cerca de R$ 9.166 por mês, em média) e{" "}
          <strong>R$ 140 mil a partir de 2028</strong>. O faturamento de 2026
          continua valendo pelo limite de R$ 81 mil. Veja os detalhes em{" "}
          <Link href="/blog/limite-mei-2026-2027" className={link}>
            Limite do MEI: R$ 81 mil em 2026 e R$ 110 mil em 2027
          </Link>
          .
        </P>

        <H2>Como saber se vou passar do limite?</H2>
        <P>
          Some o que você já faturou no ano e veja a média dos últimos meses. Com
          esses dois números, a{" "}
          <Link href="/calculadora" className={link}>
            calculadora do limite MEI
          </Link>{" "}
          projeta se o seu ano deve terminar dentro, perto ou acima do teto. É
          grátis e leva menos de um minuto.
        </P>

        <H2>Um jeito simples de não perder a conta</H2>
        <P>O difícil não é somar, é lembrar de anotar. Algumas dicas:</P>
        <Ul
          items={[
            <>registre cada venda ou PIX no dia em que entrou;</>,
            <>guarde o comprovante (uma foto já ajuda no seu controle);</>,
            <>
              no começo do mês, feche o total do mês anterior e preencha o
              relatório;
            </>,
            <>
              compare o total do ano com o limite todo mês, não só em dezembro.
            </>,
          ]}
        />
        <P>
          No <strong>LucroMEI</strong>, você tira foto do comprovante ou do PIX, o
          app lê valor e data, e você acompanha o total de receitas do mês e do
          ano, as despesas e o lucro estimado. Na hora de preencher o relatório
          mensal, os números já estão lá. Você pode{" "}
          <Link href="/cadastro" className={link}>
            testar grátis por 14 dias, sem cartão
          </Link>
          .
        </P>
        <P>
          O LucroMEI organiza suas finanças e estima seus impostos. Para as
          declarações oficiais, conte também com seu contador.
        </P>

        <H2>Perguntas frequentes</H2>
        <P>
          <strong>Faturamento é o mesmo que lucro?</strong>
          <br />
          Não. Faturamento é tudo o que entrou com vendas e serviços. Lucro é o
          que sobra depois de pagar as despesas do negócio.
        </P>
        <P>
          <strong>Preciso somar vendas sem nota fiscal?</strong>
          <br />
          Sim. O faturamento do MEI inclui o que foi vendido com e sem nota
          fiscal.
        </P>
        <P>
          <strong>A declaração de faturamento mensal é enviada para a Receita?</strong>
          <br />
          Não. O relatório mensal fica guardado com você. A declaração enviada é
          a anual, a DASN-SIMEI.
        </P>
        <P>
          <strong>Posso faturar mais de R$ 6.750 em um mês?</strong>
          <br />
          Sim. O limite é anual. O que importa é o total do ano.
        </P>
      </BlogShell>
    </>
  );
}
