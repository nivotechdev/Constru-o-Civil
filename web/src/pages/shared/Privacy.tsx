import { BackBar } from '../../components/BackBar';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Icon } from '../../components/icons/Icon';
import { useScreenUI } from '../../hooks/useStore';
import { exportMyData } from '../../services/account';
import { IS_DEMO } from '../../services/mode';
import { errorMessage } from '../../services/errors';
import { showToast } from '../../services/toast';
import { goBack, navigate } from '../../services/router';

interface PrivacyUI {
  exporting: boolean;
  exported: boolean;
}

export default function Privacy() {
  const [ui, setUi] = useScreenUI<PrivacyUI>('privacy', { exporting: false, exported: false });

  return (
    <div className="min-h-screen flex flex-col bg-concrete-50 gap-5 pb-8 lg:bg-transparent lg:min-h-0">
      <BackBar title="Privacidade e dados" onBack={() => goBack('/configuracoes')} />
      <div className="flex flex-col gap-5 px-4 sm:px-0">
        <p className="text-sm text-concrete-600">
          De acordo com a LGPD, você pode baixar uma cópia dos seus dados na Valorjob, ou excluir sua conta e seus dados
          por completo. A cópia não traz o que é de outras pessoas (como denúncias feitas contra você).
        </p>

        <Card padding="md">
          <div className="flex flex-col gap-3">
            <div className="flex gap-3 items-start">
              <Icon name="download" size={20} color="var(--text-subtle)" />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-concrete-900">Exportar meus dados</span>
                <span className="text-sm text-concrete-600">
                  Perfil, candidaturas, avaliações e avisos em um arquivo único.
                </span>
              </div>
            </div>
            {ui.exported ? (
              <span className="flex items-center gap-2 text-sm text-success-500 font-semibold">
                <Icon name="circle-check" size={16} color="var(--green-500)" />
                {IS_DEMO ? 'Arquivo enviado para o seu e-mail.' : 'Arquivo baixado no seu aparelho.'}
              </span>
            ) : (
              <Button
                label="Exportar meus dados"
                variant="secondary"
                loading={ui.exporting}
                onClick={() => {
                  setUi({ exporting: true });
                  exportMyData()
                    .then(() => setUi({ exporting: false, exported: true }))
                    .catch((e: unknown) => {
                      setUi({ exporting: false });
                      showToast(errorMessage(e), { tone: 'error' });
                    });
                }}
              />
            )}
          </div>
        </Card>

        <Card padding="md" className="border-danger-100">
          <div className="flex flex-col gap-3">
            <div className="flex gap-3 items-start">
              <Icon name="triangle-alert" size={20} color="var(--red-500)" />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-danger-500">Excluir minha conta</span>
                <span className="text-sm text-concrete-600">
                  Remove seu perfil, candidaturas e histórico. Essa ação não pode ser desfeita.
                </span>
              </div>
            </div>
            <Button
              label="Excluir minha conta"
              variant="danger"
              onClick={() => navigate('/configuracoes/excluir-conta')}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
