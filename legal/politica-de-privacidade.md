# Política de privacidade

**Versão 3.1 · atualizada em 04/12/2026**

> **Versão do piloto (ainda sem revisão de advogado).** Gerado de `web/src/services/legal.ts` — edite lá, não aqui. Os
> campos `{{...}}` são preenchidos pela empresa (ver `web/docs/CHECKLIST-LANCAMENTO.md`).

## 1. Quem cuida dos seus dados

O controlador dos dados é a {{RAZAO_SOCIAL}} ("NivoTech"), CNPJ {{CNPJ}}, {{ENDERECO}}.

Encarregado pelo tratamento de dados (DPO): {{DPO_NOME}}. Canal só para assuntos de dados pessoais: {{DPO_EMAIL}}. Respondemos em até 15 dias.

## 2. Dados que coletamos

Cadastro: nome ou razão social, CPF ou CNPJ (guardado cifrado), e-mail, WhatsApp, senha (guardada de forma irreversível), data e versão do aceite destes textos. Se entrar com o Google: nome, e-mail e foto da conta Google.

Perfil: cidade, experiência, texto de apresentação, fotos de perfil e capa, portfólio. Empresa: nome, logo, cidade, CNPJ e o que a Receita Federal informa sobre ele.

Vagas: endereço do serviço, datas, horário, valor, fotos e requisitos.

Uso: candidaturas e o histórico de cada uma, presença confirmada, diárias concluídas, avaliações, vagas salvas, convites, alertas de vaga, notificações, denúncias e bloqueios.

Pagamentos: por enquanto a Valorjob não cobra nada e não guarda dado de pagamento. Se passarmos a cobrar, esta Política será atualizada antes.

Endereço: CEP, rua, bairro e cidade (sem o número da casa), para mostrar a distância até cada bico e abrir o mural na sua cidade. Fica só com você: no perfil aparece só a cidade, e as empresas veem só um ponto aproximado (cerca de 1 km).

Localização do aparelho: só se você tocar em "Usar minha localização" no mural, para mostrar os bicos perto de onde você está. Não guardamos o seu caminho.

Dados técnicos: endereço IP nas tentativas de login (para barrar robôs), registro do aparelho para notificações (se você ligar) e relatórios de erro sem nome, e-mail, documento ou telefone.

## 3. Selfie e foto do documento (dado sensível)

Esta etapa ainda não está ativa. Se for ativada, vale o que está escrito aqui.

São pedidas só a quem quer o selo "Verificado", com consentimento próprio e destacado na tela de verificação (LGPD, art. 11, I). A foto do rosto é dado biométrico, um dado pessoal sensível.

Finalidade: conferir que você é quem diz ser e evitar fraude. Não usamos para mais nada.

Quem vê: só as pessoas da equipe de verificação da Valorjob, e cada decisão fica registrada com quem decidiu e quando. As fotos ficam em área privada, sem endereço público.

Prazo: apagadas 30 dias depois da decisão (aprovada ou recusada). Você pode retirar o consentimento a qualquer momento pelo {{DPO_EMAIL}}; o selo sai junto.

## 4. Para que usamos e com qual base legal

Para prestar o serviço que você pediu (LGPD, art. 7º, V): criar e manter a conta, mostrar vagas, ligar empresas e trabalhadores, liberar o WhatsApp depois da aprovação, mostrar o endereço do serviço (de um comércio, na vaga com o mapa; de uma casa ou apartamento, só a quem foi aprovado), avaliações e avisos.

Para a segurança de todos (legítimo interesse, art. 7º, IX): captcha, limite de tentativas, denúncias, bloqueios, moderação e verificação da empresa pelo CNPJ (dado público).

Para cumprir a lei (art. 7º, II): os registros técnicos de acesso que o provedor de hospedagem guarda.

Com o seu consentimento (art. 7º, I e art. 11, I): selfie e documento, notificações no celular e localização do aparelho.

Para entender o uso sem identificar ninguém: contamos cadastros, vagas e contratações por dia, só em números totais. Não vendemos seus dados e não usamos para publicidade.

## 5. Com quem compartilhamos

Com a outra parte da diária, só o necessário: o perfil e, depois da aprovação, o WhatsApp. O endereço de um comércio fica visível na vaga para quem tem conta; o de uma casa ou apartamento, só para quem a empresa aprovou.

Com empresas que operam o serviço para nós (operadores), sob contrato e só para isso: Supabase (banco de dados, arquivos e login; servidores em São Paulo, empresa nos EUA), Cloudflare (hospedagem do site e captcha; rede mundial), Twilio (código por WhatsApp ou SMS; EUA), Sentry (relatórios de erro sem dados pessoais; EUA), Brevo (envio de e-mails; França) e Google (login, se você escolher; EUA). A consulta do CNPJ usa a BrasilAPI (dados públicos da Receita). Para achar um endereço, o que você digita (CEP, rua, bairro, cidade) é consultado na BrasilAPI e no ViaCEP (Correios) e no OpenStreetMap (Nominatim e Photon), sem o seu nome nem a sua conta. O mapa da vaga é carregado do OpenStreetMap, que recebe a área do mapa que você abre e o seu endereço de internet (IP). Para mostrar a distância a pé e o tempo de carro da sua casa até a vaga, as coordenadas dos dois pontos (sem o seu nome, a sua rua escrita nem a sua conta) e o seu IP vão para os serviços de rota do OpenStreetMap mantidos pela FOSSGIS (Valhalla e OSRM; Alemanha) e, se um deles não responder, para o OSRM público (project-osrm.org). Se ligarmos o Google Maps, a distância passa a ser calculada pelo nosso servidor no Google (Routes API; EUA), que recebe os dois endereços em texto, sem o seu nome nem a sua conta, e o mapa passa a ser carregado do Google. Se nenhum desses serviços responder, a distância mostrada é em linha reta.

Alguns desses operadores ficam fora do Brasil. A transferência segue o art. 33 da LGPD (cláusulas contratuais padrão dos próprios operadores, art. 33, II, alínea "b").

Com autoridades, quando a lei ou uma ordem judicial exigir.

## 6. Por quanto tempo guardamos

Conta, perfil, vagas, candidaturas e avaliações: enquanto a conta existir. Ao excluir a conta, apagamos na hora seus dados, arquivos, vagas, candidaturas e as avaliações que você recebeu. As avaliações que você escreveu ficam sem o seu nome e sem o comentário; só a nota continua, na média de quem foi avaliado.

Cadastro que nunca confirmou o e-mail: 7 dias. Tentativas de login com IP e códigos do WhatsApp: 1 dia. Selfie e documento: 30 dias depois da decisão.

Pagamentos: a Valorjob não cobra nada neste momento. Registros técnicos de acesso (IP, data e hora): ficam nos servidores do provedor de hospedagem, pelo tempo que ele os guarda. Registro das decisões da equipe (moderação e verificação): 1 ano. Relatórios de erro: 30 dias.

## 7. Seus direitos

Você pode, a qualquer momento: saber se tratamos seus dados, ver e baixar uma cópia (Configurações › Privacidade e dados › Exportar), corrigir, pedir anonimização ou eliminação, saber com quem compartilhamos, retirar consentimentos e excluir a conta.

Pelo app ou pelo {{DPO_EMAIL}}. Se não ficar satisfeito, pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).

## 8. Segurança

CPF e CNPJ ficam cifrados; ninguém vê o WhatsApp, o endereço ou o documento de outra pessoa sem a regra do serviço permitir; a equipe só acessa o necessário e cada decisão fica registrada.

Se houver um incidente que possa causar risco a você, avisamos você e a ANPD.

## 9. No seu aparelho

O app guarda no navegador a sua sessão e preferências (cidade, filtros) para abrir rápido e funcionar com internet ruim. Não usamos cookies de publicidade nem rastreadores de terceiros.

## 10. Mudanças nesta política

Quando esta política mudar, avisamos no app e pedimos um novo aceite antes de continuar. A versão e a data ficam no topo.
