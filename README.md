# Couple Training — GitHub Pages + Supabase

Site instalável no iPhone, com visual Black Piano / vidro. Sem dependências de build. GitHub Pages hospeda somente os arquivos públicos; o Supabase guarda os dados privados com autenticação e políticas RLS. Sem configurar o Supabase, funciona em modo local de demonstração, sem login ou sincronização. Dados locais não são migrados automaticamente para a nuvem.

## 1. Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo, couple-training). Para Pages no plano gratuito, use repositório público. Não inclua senhas ou chaves secretas.
2. Envie **o conteúdo desta pasta** para a raiz do repositório: index.html deve ficar na raiz, junto de style.css, app.js, plan.js, config.js, icon.png e manifest.webmanifest. README e supabase.sql podem ficar no repositório.
3. Settings > Pages > Build and deployment > Deploy from a branch > main / (root) > Save.
4. Aguarde o deploy. O endereço será mostrado em Settings > Pages, normalmente https://SEUUSUARIO.github.io/couple-training/ .

## 2. Ativar login e sincronização
1. Crie um projeto no Supabase. Em Authentication > Users, crie os dois usuários com e-mail e senha forte, confirmando os e-mails. Desative novos cadastros públicos nas configurações de Auth se desejar. Copie o UUID de cada usuário.
2. No SQL Editor, execute o conteúdo de supabase.sql. Depois execute o INSERT comentado no final, substituindo os dois UUIDs e nomes pelos reais. Apenas esses dois membros terão acesso aos registros; cada um pode editar somente os próprios. Não execute o exemplo sem substituir os UUIDs.
3. Em Project Settings > API, copie a URL do projeto e a chave **publishable** ou **anon**. Em config.js, preencha url e key, por exemplo:
   window.CONFIG={url:'https://SEUPROJETO.supabase.co',key:'SUA_CHAVE_PUBLICAVEL',names:['Você','Esposa']};
   Nunca use service_role, secret key ou senha no GitHub. A chave pública é visível no navegador; a proteção dos dados depende das políticas RLS do SQL.
4. Faça commit da alteração. Abra o site, entre com cada conta em seu iPhone. Em Conta > Atualizar dados, busque os registros mais recentes do parceiro. Os dados são salvos ao editar; não há atualização em tempo real automática. Se houver erro de conexão, a tela avisa que não sincronizou; não feche antes de verificar. Não edite a mesma conta simultaneamente em dois aparelhos: cada semana é gravada como um registro completo.

## 3. Instalar no iPhone
Abra o endereço publicado no Safari > Compartilhar > Adicionar à Tela de Início. Se aparecer a opção Abrir como App da Web, mantenha-a ativada. Confirme. Repita no outro iPhone. O ícone e o modo independente usam o manifest e apple-touch-icon. Não é necessário criar um atalho no app Atalhos.

## Recursos
Treino semanal com marcação e cargas, corrida com pace, histórico e recordes de pace, barras de distância semanal, metas, peso, agenda de provas, ranking semanal por atividades e cronômetro. Cada semana começa na segunda-feira. A agenda e os registros ficam vinculados à semana em que foram cadastrados. A interface permite consultar o parceiro, mas somente editar os próprios dados no modo nuvem. Os dados de peso também são visíveis ao outro membro. O cronômetro pode ser suspenso em segundo plano pelo iOS. O site não oferece modo offline garantido. Não há recuperação de senha na interface; um administrador pode gerenciar os usuários no painel do Supabase. Use HTTPS e proteja os aparelhos. Não há notificações push.
