// ============================================================
//  script.js — CRUD com LocalStorage
//  Módulos: Usuários, Categorias, Postagens
// ============================================================


// ============================================================
//  FUNÇÕES GENÉRICAS DE MODAL
// ============================================================

// Abre o modal passando o nome do módulo (ex: 'usuarios')
function abrirModal(modulo) {
    var modal = document.getElementById('modal-' + modulo);
    modal.classList.add('aberto');
}

// Fecha o modal e limpa os campos
function fecharModal(modulo) {
    var modal = document.getElementById('modal-' + modulo);
    modal.classList.remove('aberto');
    limparFormulario(modulo);
}

// Fechar modal clicando fora da caixinha
document.addEventListener('click', function(evento) {
    var modulos = ['usuarios', 'categorias', 'postagens'];
    modulos.forEach(function(modulo) {
        var modal = document.getElementById('modal-' + modulo);
        // Se clicou exatamente no fundo escuro (não na caixa)
        if (modal && evento.target === modal) {
            fecharModal(modulo);
        }
    });
});


// ============================================================
//  FUNÇÕES AUXILIARES
// ============================================================

// Gera um ID único baseado no tempo
function gerarId() {
    return Date.now();
}

// Formata o ID para mostrar com 2 dígitos (ex: 01, 02)
function formatarId(id, lista) {
    var posicao = lista.findIndex(function(item) { return item.id === id; });
    return String(posicao + 1).padStart(2, '0');
}

// Retorna o HTML do badge de status
function badgeStatus(status) {
    var classe = (status === 'Ativo' || status === 'Publicado') ? 'ativo' : 'inativo';
    return '<span class="badge ' + classe + '">' + status + '</span>';
}


// ============================================================
//  MÓDULO: USUÁRIOS
// ============================================================

// Carrega a lista do LocalStorage (ou array vazio se não existir)
function getUsuarios() {
    var dados = localStorage.getItem('usuarios');
    return dados ? JSON.parse(dados) : [];
}

// Salva a lista no LocalStorage
function setUsuarios(lista) {
    localStorage.setItem('usuarios', JSON.stringify(lista));
}

// Mostra os usuários na tabela
function renderUsuarios() {
    var tbody = document.getElementById('tabela-usuarios');
    if (!tbody) return; // Não está na página de usuários

    var lista = getUsuarios();
    tbody.innerHTML = ''; // Limpa a tabela

    if (lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="msg-vazia">Nenhum usuário cadastrado.</td></tr>';
        return;
    }

    // Para cada usuário, cria uma linha na tabela
    lista.forEach(function(usuario, index) {
        var numero = String(index + 1).padStart(2, '0');
        var linha = '<tr>';
        linha += '<td>' + numero + '</td>';
        linha += '<td>' + usuario.nome + '</td>';
        linha += '<td>' + usuario.email + '</td>';
        linha += '<td>' + usuario.acesso + '</td>';
        linha += '<td>' + badgeStatus(usuario.status) + '</td>';
        linha += '<td>';
        linha += '<button class="btn-editar" onclick="editarUsuario(' + usuario.id + ')">✏️ Editar</button> ';
        linha += '<button class="btn-excluir" onclick="excluirUsuario(' + usuario.id + ')">🗑️ Excluir</button>';
        linha += '</td>';
        linha += '</tr>';
        tbody.innerHTML += linha;
    });
}

// Limpa os campos do formulário de usuários
function limparFormulario(modulo) {
    if (modulo === 'usuarios') {
        document.getElementById('usuario-id').value    = '';
        document.getElementById('usuario-nome').value  = '';
        document.getElementById('usuario-email').value = '';
        document.getElementById('usuario-acesso').value  = 'Administrador';
        document.getElementById('usuario-status').value  = 'Ativo';
        document.getElementById('modal-usuarios-titulo').textContent = 'Adicionar Usuário';
    }
    if (modulo === 'categorias') {
        document.getElementById('categoria-id').value        = '';
        document.getElementById('categoria-nome').value      = '';
        document.getElementById('categoria-descricao').value = '';
        document.getElementById('categoria-status').value    = 'Ativo';
        document.getElementById('modal-categorias-titulo').textContent = 'Adicionar Categoria';
    }
    if (modulo === 'postagens') {
        document.getElementById('postagem-id').value        = '';
        document.getElementById('postagem-titulo').value    = '';
        document.getElementById('postagem-categoria').value = '';
        document.getElementById('postagem-autor').value     = '';
        document.getElementById('postagem-status').value    = 'Publicado';
        document.getElementById('modal-postagens-titulo').textContent = 'Adicionar Postagem';
    }
}

// Salva (criar ou editar) um usuário
function salvarUsuario() {
    var id    = document.getElementById('usuario-id').value;
    var nome  = document.getElementById('usuario-nome').value.trim();
    var email = document.getElementById('usuario-email').value.trim();
    var acesso = document.getElementById('usuario-acesso').value;
    var status = document.getElementById('usuario-status').value;

    // Validação simples
    if (nome === '' || email === '') {
        alert('Por favor, preencha o nome e o e-mail!');
        return;
    }

    var lista = getUsuarios();

    if (id === '') {
        // CRIAR — adiciona novo usuário na lista
        var novoUsuario = {
            id:     gerarId(),
            nome:   nome,
            email:  email,
            acesso: acesso,
            status: status
        };
        lista.push(novoUsuario);
    } else {
        // EDITAR — encontra o usuário pelo ID e atualiza
        lista = lista.map(function(u) {
            if (u.id == id) {
                u.nome   = nome;
                u.email  = email;
                u.acesso = acesso;
                u.status = status;
            }
            return u;
        });
    }

    setUsuarios(lista);    // Salva no LocalStorage
    renderUsuarios();      // Atualiza a tabela
    fecharModal('usuarios'); // Fecha o modal
}

// Preenche o formulário com os dados para editar
function editarUsuario(id) {
    var lista   = getUsuarios();
    var usuario = lista.find(function(u) { return u.id === id; });

    if (!usuario) return;

    // Preenche os campos com os dados do usuário
    document.getElementById('usuario-id').value    = usuario.id;
    document.getElementById('usuario-nome').value  = usuario.nome;
    document.getElementById('usuario-email').value = usuario.email;
    document.getElementById('usuario-acesso').value  = usuario.acesso;
    document.getElementById('usuario-status').value  = usuario.status;
    document.getElementById('modal-usuarios-titulo').textContent = 'Editar Usuário';

    abrirModal('usuarios');
}

// Remove um usuário da lista
function excluirUsuario(id) {
    if (!confirm('Tem certeza que deseja excluir este usuário?')) return;

    var lista = getUsuarios();
    // Filtra e remove o usuário com o ID informado
    lista = lista.filter(function(u) { return u.id !== id; });

    setUsuarios(lista);
    renderUsuarios();
}


// ============================================================
//  MÓDULO: CATEGORIAS
// ============================================================

function getCategorias() {
    var dados = localStorage.getItem('categorias');
    return dados ? JSON.parse(dados) : [];
}

function setCategorias(lista) {
    localStorage.setItem('categorias', JSON.stringify(lista));
}

function renderCategorias() {
    var tbody = document.getElementById('tabela-categorias');
    if (!tbody) return;

    var lista = getCategorias();
    tbody.innerHTML = '';

    if (lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="msg-vazia">Nenhuma categoria cadastrada.</td></tr>';
        return;
    }

    lista.forEach(function(cat, index) {
        var numero = String(index + 1).padStart(2, '0');
        var linha = '<tr>';
        linha += '<td>' + numero + '</td>';
        linha += '<td>' + cat.nome + '</td>';
        linha += '<td>' + cat.descricao + '</td>';
        linha += '<td>' + badgeStatus(cat.status) + '</td>';
        linha += '<td>';
        linha += '<button class="btn-editar" onclick="editarCategoria(' + cat.id + ')">✏️ Editar</button> ';
        linha += '<button class="btn-excluir" onclick="excluirCategoria(' + cat.id + ')">🗑️ Excluir</button>';
        linha += '</td>';
        linha += '</tr>';
        tbody.innerHTML += linha;
    });
}

function salvarCategoria() {
    var id        = document.getElementById('categoria-id').value;
    var nome      = document.getElementById('categoria-nome').value.trim();
    var descricao = document.getElementById('categoria-descricao').value.trim();
    var status    = document.getElementById('categoria-status').value;

    if (nome === '') {
        alert('Por favor, preencha o nome da categoria!');
        return;
    }

    var lista = getCategorias();

    if (id === '') {
        // CRIAR
        lista.push({ id: gerarId(), nome: nome, descricao: descricao, status: status });
    } else {
        // EDITAR
        lista = lista.map(function(c) {
            if (c.id == id) {
                c.nome      = nome;
                c.descricao = descricao;
                c.status    = status;
            }
            return c;
        });
    }

    setCategorias(lista);
    renderCategorias();
    fecharModal('categorias');
}

function editarCategoria(id) {
    var lista = getCategorias();
    var cat   = lista.find(function(c) { return c.id === id; });
    if (!cat) return;

    document.getElementById('categoria-id').value        = cat.id;
    document.getElementById('categoria-nome').value      = cat.nome;
    document.getElementById('categoria-descricao').value = cat.descricao;
    document.getElementById('categoria-status').value    = cat.status;
    document.getElementById('modal-categorias-titulo').textContent = 'Editar Categoria';

    abrirModal('categorias');
}

function excluirCategoria(id) {
    if (!confirm('Tem certeza que deseja excluir esta categoria?')) return;

    var lista = getCategorias();
    lista = lista.filter(function(c) { return c.id !== id; });

    setCategorias(lista);
    renderCategorias();
}


// ============================================================
//  MÓDULO: POSTAGENS
// ============================================================

function getPostagens() {
    var dados = localStorage.getItem('postagens');
    return dados ? JSON.parse(dados) : [];
}

function setPostagens(lista) {
    localStorage.setItem('postagens', JSON.stringify(lista));
}

function renderPostagens() {
    var tbody = document.getElementById('tabela-postagens');
    if (!tbody) return;

    var lista = getPostagens();
    tbody.innerHTML = '';

    if (lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="msg-vazia">Nenhuma postagem cadastrada.</td></tr>';
        return;
    }

    lista.forEach(function(post, index) {
        var numero = String(index + 1).padStart(2, '0');
        var linha = '<tr>';
        linha += '<td>' + numero + '</td>';
        linha += '<td>' + post.titulo + '</td>';
        linha += '<td>' + post.categoria + '</td>';
        linha += '<td>' + post.autor + '</td>';
        linha += '<td>' + badgeStatus(post.status) + '</td>';
        linha += '<td>';
        linha += '<button class="btn-editar" onclick="editarPostagem(' + post.id + ')">✏️ Editar</button> ';
        linha += '<button class="btn-excluir" onclick="excluirPostagem(' + post.id + ')">🗑️ Excluir</button>';
        linha += '</td>';
        linha += '</tr>';
        tbody.innerHTML += linha;
    });
}

function salvarPostagem() {
    var id        = document.getElementById('postagem-id').value;
    var titulo    = document.getElementById('postagem-titulo').value.trim();
    var categoria = document.getElementById('postagem-categoria').value.trim();
    var autor     = document.getElementById('postagem-autor').value.trim();
    var status    = document.getElementById('postagem-status').value;

    if (titulo === '' || autor === '') {
        alert('Por favor, preencha o título e o autor!');
        return;
    }

    var lista = getPostagens();

    if (id === '') {
        // CRIAR
        lista.push({ id: gerarId(), titulo: titulo, categoria: categoria, autor: autor, status: status });
    } else {
        // EDITAR
        lista = lista.map(function(p) {
            if (p.id == id) {
                p.titulo    = titulo;
                p.categoria = categoria;
                p.autor     = autor;
                p.status    = status;
            }
            return p;
        });
    }

    setPostagens(lista);
    renderPostagens();
    fecharModal('postagens');
}

function editarPostagem(id) {
    var lista = getPostagens();
    var post  = lista.find(function(p) { return p.id === id; });
    if (!post) return;

    document.getElementById('postagem-id').value        = post.id;
    document.getElementById('postagem-titulo').value    = post.titulo;
    document.getElementById('postagem-categoria').value = post.categoria;
    document.getElementById('postagem-autor').value     = post.autor;
    document.getElementById('postagem-status').value    = post.status;
    document.getElementById('modal-postagens-titulo').textContent = 'Editar Postagem';

    abrirModal('postagens');
}

function excluirPostagem(id) {
    if (!confirm('Tem certeza que deseja excluir esta postagem?')) return;

    var lista = getPostagens();
    lista = lista.filter(function(p) { return p.id !== id; });

    setPostagens(lista);
    renderPostagens();
}


// ============================================================
//  INICIALIZAÇÃO — roda assim que a página carrega
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    // Renderiza a tabela correta dependendo da página aberta
    renderUsuarios();
    renderCategorias();
    renderPostagens();
});
