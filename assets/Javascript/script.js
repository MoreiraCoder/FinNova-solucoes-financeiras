      document.addEventListener('DOMContentLoaded', () => {

        const textToType = "Sua vida financeira com a clareza e estrutura que você precisa.";
        const titleElement = document.getElementById('typewriter-title');
        let charIndex = 0;

        function typeEffect() {
          if (titleElement && charIndex < textToType.length) {
            titleElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 35);
          } else if (titleElement) {
            setTimeout(() => { titleElement.classList.remove('typing-cursor'); }, 1000);
          }
        }
        typeEffect();

        const applyMask = (input, isPhone = false) => {
          if (!input) return;
          input.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (isPhone) {
              v = v.substring(0, 11);
              v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
              v = v.replace(/(\d)(\d{4})$/, '$1-$2');
            } else {
              if (v.length <= 11) {
                v = v.replace(/(\d{3})(\d)/, '$1.$2');
                v = v.replace(/(\d{3})(\d)/, '$1.$2');
                v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
              } else {
                v = v.substring(0, 14);
                v = v.replace(/^(\d{2})(\d)/, '$1.$2');
                v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
                v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
                v = v.replace(/(\d{4})(\d)/, '$1-$2');
              }
            }
            e.target.value = v;
          });
        };

        applyMask(document.getElementById('cpf'));
        applyMask(document.getElementById('modal-cpf'));
        applyMask(document.getElementById('modal-phone'), true);

        const registerModal = document.getElementById('register-modal');
        const modalContent = document.getElementById('modal-content');
        const btnOpenModal = document.getElementById('btn-open-modal');
        const btnCloseModal = document.getElementById('btn-close-modal');
        const registerForm = document.getElementById('register-form');
        const modalFeedback = document.getElementById('modal-feedback');
        const btnModalSubmit = document.getElementById('btn-modal-submit');

        const openModal = () => {
          registerModal.classList.remove('opacity-0', 'pointer-events-none');
          modalContent.classList.remove('scale-95');
          modalContent.classList.add('scale-100');
          btnOpenModal.setAttribute('aria-expanded', 'true');
          document.getElementById('modal-nome').focus();
        };

        const closeModal = () => {
          registerModal.classList.add('opacity-0', 'pointer-events-none');
          modalContent.classList.remove('scale-100');
          modalContent.classList.add('scale-95');
          btnOpenModal.setAttribute('aria-expanded', 'false');
          btnOpenModal.focus();
        };

        if (btnOpenModal) btnOpenModal.addEventListener('click', openModal);
        if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
        if (registerModal) {
          registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) closeModal();
          });
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !registerModal.classList.contains('opacity-0')) {
              closeModal();
            }
          });
        }

        if (registerForm) {
          registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            btnModalSubmit.disabled = true;
            btnModalSubmit.textContent = "Processando...";

            setTimeout(() => {
              modalFeedback.className = "mb-4 p-3 text-sm rounded-lg text-center font-normal bg-green-100 text-green-800 block";
              modalFeedback.textContent = "Cadastro realizado com sucesso! Enviamos as instruções de acesso para seu e-mail.";
              btnModalSubmit.textContent = "Sucesso!";

              setTimeout(() => {
                registerForm.reset();
                modalFeedback.className = "hidden";
                btnModalSubmit.disabled = false;
                btnModalSubmit.textContent = "Finalizar Cadastro Gratuito";
                closeModal();
              }, 3000);
            }, 1200);
          });
        }

        const loginForm = document.getElementById('login-form');
        const loginFeedback = document.getElementById('login-feedback');
        const btnSubmit = document.getElementById('btn-submit');
        const cpfInput = document.getElementById('cpf');
        const btnForgotPass = document.getElementById('btn-forgot-pass');

        if (btnForgotPass) {
          btnForgotPass.addEventListener('click', () => {
            loginFeedback.className = "mb-3 p-2.5 text-xs rounded-lg text-center font-normal bg-blue-100 text-blue-800 block";
            loginFeedback.textContent = "Instruções de redefinição enviadas para seu e-mail/celular cadastrado.";
          });
        }

        if (loginForm) {
          loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cpfInput.value.length < 14) {
              loginFeedback.className = "mb-3 p-2.5 text-xs rounded-lg text-center font-normal bg-red-100 text-red-800 block";
              loginFeedback.textContent = "Por favor, digite um CPF ou CNPJ válido.";
              return;
            }
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = `<span>Autenticando...</span>`;

            setTimeout(() => {
              loginFeedback.className = "mb-3 p-2.5 text-xs rounded-lg text-center font-normal bg-green-100 text-green-800 block";
              loginFeedback.textContent = "Acesso autorizado! Redirecionando...";
              btnSubmit.innerHTML = "<span>Sucesso!</span>";
              setTimeout(() => {
                loginForm.reset();
                loginFeedback.className = "hidden";
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = "<span>Entrar na Conta</span>";
              }, 2500);
            }, 1200);
          });
        }

        const revealElements = document.querySelectorAll('.reveal');
        function checkReveal() {
          const windowHeight = window.innerHeight;
          revealElements.forEach(el => {
            if (el.getBoundingClientRect().top < windowHeight - 80) {
              el.classList.add('active');
            }
          });
        }
        window.addEventListener('scroll', checkReveal);
        checkReveal();

        const rangeValor = document.getElementById('range-valor');
        const valorDisplay = document.getElementById('valor-display');
        const resFinnova = document.getElementById('resultado-finnova');
        const lucroFinnova = document.getElementById('lucro-finnova');
        const resPoupanca = document.getElementById('resultado-poupanca');
        const lucroPoupanca = document.getElementById('lucro-poupanca');

        function atualizarSimulacao() {
          if (!rangeValor) return;
          const valor = parseFloat(rangeValor.value);
          valorDisplay.textContent = `R$ ${valor.toLocaleString('pt-BR')}`;

          const cdiAnual = 0.107;
          const poupancaAnual = 0.0617;

          const ganhoFinnova = valor * cdiAnual;
          const ganhoPoupanca = valor * poupancaAnual;

          resFinnova.textContent = `R$ ${(valor + ganhoFinnova).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
          lucroFinnova.textContent = `+ R$ ${ganhoFinnova.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} de rendimento`;

          resPoupanca.textContent = `R$ ${(valor + ganhoPoupanca).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
          lucroPoupanca.textContent = `+ R$ ${ganhoPoupanca.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})} de rendimento`;
        }

        if (rangeValor) rangeValor.addEventListener('input', atualizarSimulacao);

        document.querySelectorAll('.faq-btn').forEach(button => {
          button.addEventListener('click', () => {
            const answer = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            const isHidden = answer.classList.contains('hidden');

            document.querySelectorAll('.faq-answer').forEach(a => a.classList.add('hidden'));
            document.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');
            document.querySelectorAll('.faq-btn').forEach(b => b.setAttribute('aria-expanded', 'false'));

            if (isHidden) {
              answer.classList.remove('hidden');
              icon.textContent = '−';
              button.setAttribute('aria-expanded', 'true');
            }
          });
        });

        const toggleCard = (card) => {
          const details = card.querySelector('.product-details');
          const isOpen = details.classList.contains('max-h-96');

          document.querySelectorAll('.product-details').forEach(d => {
            d.classList.remove('max-h-96', 'opacity-100', 'pt-2');
            d.classList.add('max-h-0', 'opacity-0');
          });
          document.querySelectorAll('.product-card').forEach(c => {
            c.classList.remove('ring-2', 'ring-brand-accent', 'border-transparent');
            c.classList.add('border-gray-200');
            c.setAttribute('aria-expanded', 'false');
          });

          if (!isOpen) {
            details.classList.remove('max-h-0', 'opacity-0');
            details.classList.add('max-h-96', 'opacity-100', 'pt-2');
            card.classList.remove('border-gray-200');
            card.classList.add('ring-2', 'ring-brand-accent', 'border-transparent');
            card.setAttribute('aria-expanded', 'true');
          }
        };

        document.querySelectorAll('.product-card').forEach(card => {
          card.addEventListener('click', (e) => {
            if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
              toggleCard(card);
            }
          });
          card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') {
                e.preventDefault();
                toggleCard(card);
              }
            }
          });
        });

        document.querySelectorAll('.btn-card-action').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal();
          });
        });

        const btnToggleChat = document.getElementById('btn-toggle-chat');
        const btnCloseChat = document.getElementById('btn-close-chat');
        const chatWindow = document.getElementById('chat-window');
        const chatForm = document.getElementById('chat-form');
        const chatInput = document.getElementById('chat-input');
        const chatMessages = document.getElementById('chat-messages');
        const topbarChatBtn = document.getElementById('topbar-chat-btn');

        const toggleChat = () => {
          const isHidden = chatWindow.classList.contains('hidden');
          if (isHidden) {
            chatWindow.classList.remove('hidden');
            setTimeout(() => {
              chatWindow.classList.remove('scale-95');
              chatWindow.classList.add('scale-100');
            }, 10);
            btnToggleChat.setAttribute('aria-expanded', 'true');
            chatInput.focus();
          } else {
            chatWindow.classList.remove('scale-100');
            chatWindow.classList.add('scale-95');
            setTimeout(() => {
              chatWindow.classList.add('hidden');
            }, 200);
            btnToggleChat.setAttribute('aria-expanded', 'false');
          }
        };

        if (btnToggleChat) btnToggleChat.addEventListener('click', toggleChat);
        if (btnCloseChat) btnCloseChat.addEventListener('click', toggleChat);
        if (topbarChatBtn) topbarChatBtn.addEventListener('click', toggleChat);

        const addChatMessage = (text, isUser = false) => {
          const msgDiv = document.createElement('div');
          msgDiv.className = `flex items-start gap-2 ${isUser ? 'justify-end' : ''}`;
          
          if (isUser) {
            msgDiv.innerHTML = `
              <div class="bg-brand-accent text-gray-900 font-medium p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[80%]">
                  ${text}
              </div>
            `;
          } else {
            msgDiv.innerHTML = `
              <div class="w-7 h-7 rounded-full bg-brand-dark text-white flex items-center justify-center text-xs font-bold shrink-0">FN</div>
              <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-200 text-gray-800 max-w-[80%]">
                  ${text}
              </div>
            `;
          }

          chatMessages.appendChild(msgDiv);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const processUserMessage = (msg) => {
          addChatMessage(msg, true);
          
          setTimeout(() => {
            const cleanMsg = msg.toLowerCase();
            let reply = "Um de nossos especialistas estará com você em instantes. Enquanto isso, você também pode abrir sua conta gratuitamente no botão do menu superior!";
            
            if (cleanMsg.includes('abrir') || cleanMsg.includes('conta')) {
              reply = "Para abrir sua conta gratuita, você só precisa clicar em 'Abra sua Conta' no topo da página e ter em mãos um documento com foto. Leva menos de 2 minutos!";
            } else if (cleanMsg.includes('cartão') || cleanMsg.includes('limite')) {
              reply = "Nosso cartão é 100% isento de anuidade! A análise de crédito é feita na hora da abertura da conta.";
            } else if (cleanMsg.includes('atendente') || cleanMsg.includes('humano')) {
              reply = "Transferindo seu atendimento para um consultor. Tempo estimado de espera: 1 minuto. Obrigado por aguardar!";
            } else if (cleanMsg.includes('segurança') || cleanMsg.includes('seguro')) {
              reply = "Sua segurança é nossa prioridade. Contamos com criptografia ponta a ponta e garantia do FGC até R$ 250 mil por CPF.";
            }

            addChatMessage(reply, false);
          }, 800);
        };

        if (chatForm) {
          chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (text) {
              processUserMessage(text);
              chatInput.value = '';
            }
          });
        }

        document.querySelectorAll('.chat-quick-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            processUserMessage(btn.textContent);
          });
        });

      });