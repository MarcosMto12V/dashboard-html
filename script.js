// script.js – interações para Dashboard, Agenda, Financeiro, Alunos e Configurações

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚗 DriveMarch · Sistema carregado');

  // ===== 1. BOTÃO "ABRIR CHAMADO" =====
  const supportBtn = document.querySelector('.btn-support');
  if (supportBtn) {
    supportBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('🛟 Suporte: seu chamado foi aberto. Em breve responderemos.');
    });
  }

  // ===== 2. LINKS "VER" (Dashboard e Agenda) =====
  const verLinks = document.querySelectorAll('.link-ver');
  verLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      let aluno = 'aula';
      const card = this.closest('.class-card') || this.closest('li');
      if (card) {
        const studentEl = card.querySelector('.class-student') || card.querySelector('.student');
        if (studentEl) aluno = studentEl.textContent.trim();
      }
      alert(`👁️ Detalhes da aula de ${aluno}`);
    });
  });

  // ===== 3. BOTÃO "NOVA AULA" (Agenda) =====
  const newClassBtn = document.querySelector('.btn-new-class');
  if (newClassBtn) {
    newClassBtn.addEventListener('click', function() {
      alert('➕ Abrir formulário para nova aula');
    });
  }

  // ===== 4. NAVEGAÇÃO SIDEBAR =====
  const navItems = document.querySelectorAll('.sidebar-nav li');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      const link = this.querySelector('a');
      if (link && !link.getAttribute('href')) {
        e.preventDefault();
        navItems.forEach(li => li.classList.remove('active'));
        this.classList.add('active');
        const nome = link.textContent.trim();
        alert(`📌 Navegando para: ${nome}`);
      }
    });
  });

  // ===== 5. ATUALIZAR DATA (Agenda) =====
  const todayDate = document.querySelector('.today-date');
  if (todayDate) {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
                   'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const mesExtenso = meses[hoje.getMonth()];
    const ano = hoje.getFullYear();
    todayDate.textContent = `${dia} de ${mesExtenso} de ${ano}`;
  }

  // ===== 6. GRÁFICO (Financeiro) =====
  const ctx = document.getElementById('earningsChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['01/06', '08/06', '15/06', '22/06', '29/06'],
        datasets: [{
          label: 'Ganhos (R$)',
          data: [1200, 1800, 2800, 3800, 4680],
          borderColor: '#1d6f9c',
          backgroundColor: 'rgba(29, 111, 156, 0.08)',
          borderWidth: 3,
          pointBackgroundColor: '#1d6f9c',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5,
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return `R$ ${context.parsed.y.toLocaleString('pt-BR')}`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return value >= 1000 ? `${value/1000}k` : value;
              },
              maxTicksLimit: 6
            },
            grid: {
              color: 'rgba(0,0,0,0.04)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  // ===== 7. BOTÃO "VER TODAS" (Financeiro) =====
  const verTodasBtn = document.querySelector('.link-ver-all');
  if (verTodasBtn) {
    verTodasBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('📋 Mostrando todas as movimentações financeiras');
    });
  }

  // ===== 8. BOTÃO "VER FINANCEIRO" (Dashboard) =====
  const financeBtn = document.querySelector('.btn-finance');
  if (financeBtn) {
    financeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.location.href = 'financeiro.html';
    });
  }

  // ===== 9. CLIQUE NOS CARDS KPI (Dashboard) =====
  const kpiCards = document.querySelectorAll('.kpi-card');
  kpiCards.forEach(card => {
    card.addEventListener('click', function() {
      const label = this.querySelector('.kpi-label')?.textContent || 'card';
      alert(`📊 Detalhes de: ${label}`);
    });
  });

  // ===== 10. CLIQUE NOS CARDS FINANCEIROS =====
  const financeKpiCards = document.querySelectorAll('.finance-kpi-card');
  financeKpiCards.forEach(card => {
    card.addEventListener('click', function() {
      const label = this.querySelector('.finance-kpi-label')?.textContent || 'card';
      alert(`📊 Detalhes de: ${label}`);
    });
  });

  // ===== 11. CLIQUE NAS MOVIMENTAÇÕES (Financeiro) =====
  const transactions = document.querySelectorAll('.transaction-list li');
  transactions.forEach(transaction => {
    transaction.addEventListener('click', function() {
      const desc = this.querySelector('.transaction-desc')?.textContent || 'movimentação';
      alert(`📄 Detalhes da movimentação: ${desc}`);
    });
  });

  // ===== 12. CLIQUE NAS AVALIAÇÕES (Dashboard) =====
  const reviews = document.querySelectorAll('.review-list li');
  reviews.forEach(review => {
    review.addEventListener('click', function() {
      const student = this.querySelector('.review-student')?.textContent || 'aluno';
      alert(`⭐ Avaliação de ${student}`);
    });
  });

  // ==============================================
  // ===== FUNÇÕES DA PÁGINA ALUNOS =====
  // ==============================================

  // ===== 13. BUSCA DE ALUNOS =====
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase().trim();
      const studentCards = document.querySelectorAll('.student-card');
      
      studentCards.forEach(card => {
        const name = card.querySelector('.student-name')?.textContent?.toLowerCase() || '';
        const category = card.querySelector('.student-category')?.textContent?.toLowerCase() || '';
        const matches = name.includes(searchTerm) || category.includes(searchTerm);
        card.style.display = matches ? '' : 'none';
      });
    });
  }

  // ===== 14. FILTROS (Todos | Ativos | Inativos) =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const filter = this.dataset.filter;
      const studentCards = document.querySelectorAll('.student-card');
      const searchInput = document.getElementById('searchInput');
      const searchTerm = searchInput?.value?.toLowerCase().trim() || '';
      
      studentCards.forEach(card => {
        const status = card.dataset.status;
        let show = true;
        
        if (filter === 'active' && status !== 'active') show = false;
        if (filter === 'inactive' && status !== 'inactive') show = false;
        
        if (show && searchTerm) {
          const name = card.querySelector('.student-name')?.textContent?.toLowerCase() || '';
          const category = card.querySelector('.student-category')?.textContent?.toLowerCase() || '';
          if (!name.includes(searchTerm) && !category.includes(searchTerm)) {
            show = false;
          }
        }
        
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // ===== 15. BOTÃO "NOVO ALUNO" =====
  const newStudentBtn = document.querySelector('.btn-new-student');
  if (newStudentBtn) {
    newStudentBtn.addEventListener('click', function() {
      alert('➕ Abrir formulário para cadastrar novo aluno');
    });
  }

  // ===== 16. FUNÇÕES DOS BOTÕES DOS CARDS =====
  window.showStudentDetail = function(name) {
    const modal = document.getElementById('studentModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `📋 ${name}`;
    modalBody.innerHTML = `
      <div class="detail-item">
        <span class="detail-label">Nome completo</span>
        <span class="detail-value">${name}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Categoria</span>
        <span class="detail-value">Categoria B</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Status</span>
        <span class="detail-value" style="color: #1a7a4e;">Ativo</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Total de aulas</span>
        <span class="detail-value">12</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Progresso</span>
        <span class="detail-value">75%</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Data de cadastro</span>
        <span class="detail-value">15/03/2024</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Telefone</span>
        <span class="detail-value">(11) 99999-9999</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">E-mail</span>
        <span class="detail-value">${name.toLowerCase().replace(' ', '.')}@email.com</span>
      </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  window.showStudentClasses = function(name) {
    const modal = document.getElementById('studentModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `📅 Aulas de ${name}`;
    modalBody.innerHTML = `
      <div class="detail-item">
        <span class="detail-label">Próxima aula</span>
        <span class="detail-value">15/06/2024 - 08:00</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Última aula</span>
        <span class="detail-value">08/06/2024 - 10:00</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Total de aulas</span>
        <span class="detail-value">12</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Aulas concluídas</span>
        <span class="detail-value">9</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Frequência</span>
        <span class="detail-value">95%</span>
      </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  window.showStudentFinance = function(name) {
    const modal = document.getElementById('studentModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `💰 Financeiro de ${name}`;
    modalBody.innerHTML = `
      <div class="detail-item">
        <span class="detail-label">Total investido</span>
        <span class="detail-value">R$ 1.800,00</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Último pagamento</span>
        <span class="detail-value">R$ 150,00 - 10/06/2024</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Próximo vencimento</span>
        <span class="detail-value">15/06/2024</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Status</span>
        <span class="detail-value" style="color: #1a7a4e;">Em dia</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Pacote</span>
        <span class="detail-value">10 aulas + 2 extras</span>
      </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  window.viewFullProfile = function(name) {
    alert(`👤 Abrindo perfil completo de ${name}`);
  };

  // ===== 17. FECHAR MODAL DE ALUNOS =====
  window.closeModal = function() {
    const modal = document.getElementById('studentModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  };

  // ==============================================
  // ===== FUNÇÕES DA PÁGINA CONFIGURAÇÕES =====
  // ==============================================

  // ===== 18. EDITAR INFORMAÇÕES =====
  window.openEditModal = function() {
    const modal = document.getElementById('editModal');
    if (modal) {
      // Preencher com dados atuais
      document.getElementById('editName').value = document.getElementById('displayName')?.textContent || '';
      document.getElementById('editEmail').value = document.getElementById('displayEmail')?.textContent || '';
      document.getElementById('editPhone').value = document.getElementById('displayPhone')?.textContent || '';
      document.getElementById('editCpf').value = document.getElementById('displayCpf')?.textContent || '';
      document.getElementById('editAgency').value = document.getElementById('displayAgency')?.textContent || '';
      document.getElementById('editVehicle').value = document.getElementById('displayVehicle')?.textContent || '';
      
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeEditModal = function() {
    const modal = document.getElementById('editModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  };

  window.saveChanges = function(event) {
    event.preventDefault();
    
    // Coletar novos valores
    const newName = document.getElementById('editName').value;
    const newEmail = document.getElementById('editEmail').value;
    const newPhone = document.getElementById('editPhone').value;
    const newCpf = document.getElementById('editCpf').value;
    const newAgency = document.getElementById('editAgency').value;
    const newVehicle = document.getElementById('editVehicle').value;
    
    // Atualizar display
    const displayName = document.getElementById('displayName');
    const displayEmail = document.getElementById('displayEmail');
    const displayPhone = document.getElementById('displayPhone');
    const displayCpf = document.getElementById('displayCpf');
    const displayAgency = document.getElementById('displayAgency');
    const displayVehicle = document.getElementById('displayVehicle');
    
    if (displayName) displayName.textContent = newName;
    if (displayEmail) displayEmail.textContent = newEmail;
    if (displayPhone) displayPhone.textContent = newPhone;
    if (displayCpf) displayCpf.textContent = newCpf;
    if (displayAgency) displayAgency.textContent = newAgency;
    if (displayVehicle) displayVehicle.textContent = newVehicle;
    
    // Fechar modal
    closeEditModal();
    
    // Feedback
    alert('✅ Informações atualizadas com sucesso!');
  };

  // ===== 19. ALTERAR FOTO =====
  window.changePhoto = function() {
    // Criar input file hidden
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          const photoPreview = document.querySelector('.photo-preview');
          if (photoPreview) {
            // Remover ícone e adicionar imagem
            photoPreview.innerHTML = `<img src="${event.target.result}" alt="Foto de perfil" />`;
            alert('✅ Foto atualizada com sucesso!');
          }
        };
        reader.readAsDataURL(file);
      }
    };
    fileInput.click();
  };

  // ===== 20. ALTERAR SENHA =====
  window.changePassword = function() {
    const current = document.getElementById('currentPassword')?.value;
    const newPass = document.getElementById('newPassword')?.value;
    const confirm = document.getElementById('confirmPassword')?.value;
    
    if (!current || !newPass || !confirm) {
      alert('⚠️ Por favor, preencha todos os campos.');
      return;
    }
    
    if (newPass.length < 6) {
      alert('⚠️ A nova senha deve ter pelo menos 6 caracteres.');
      return;
    }
    
    if (newPass !== confirm) {
      alert('⚠️ As senhas não coincidem.');
      return;
    }
    
    // Limpar campos
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
    
    alert('✅ Senha alterada com sucesso!');
  };

  // ===== 21. MOSTRAR/OCULTAR SENHA =====
  window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    const button = input?.parentElement?.querySelector('.toggle-password');
    if (input && button) {
      const icon = button.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
      }
    }
  };

  // ===== 22. EXCLUIR CONTA =====
  window.deleteAccount = function() {
    const modal = document.getElementById('deleteModal');
    if (modal) {
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeDeleteModal = function() {
    const modal = document.getElementById('deleteModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  };

  window.confirmDelete = function() {
    const confirmDelete = confirm('⚠️ Tem certeza absoluta que deseja excluir sua conta? Esta ação é irreversível!');
    if (confirmDelete) {
      // Simular exclusão
      alert('🗑️ Sua conta foi excluída com sucesso. Redirecionando para página inicial...');
      closeDeleteModal();
      // Redirecionar (simulação)
      window.location.href = 'index.html';
    }
  };

  // ===== 23. FECHAR MODAIS CLICANDO FORA =====
  window.addEventListener('click', function(event) {
    // Modal de alunos
    const studentModal = document.getElementById('studentModal');
    if (studentModal && event.target === studentModal) {
      closeModal();
    }
    
    // Modal de edição
    const editModal = document.getElementById('editModal');
    if (editModal && event.target === editModal) {
      closeEditModal();
    }
    
    // Modal de exclusão
    const deleteModal = document.getElementById('deleteModal');
    if (deleteModal && event.target === deleteModal) {
      closeDeleteModal();
    }
  });

  // ===== 24. FECHAR MODAIS COM ESC =====
  window.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      closeModal();
      closeEditModal();
      closeDeleteModal();
    }
  });

  console.log('✅ Todos os módulos carregados com sucesso!');
});