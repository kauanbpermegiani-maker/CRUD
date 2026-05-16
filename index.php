<?php
// Página atual (padrão: inicio)
$pagina = isset($_GET['pagina']) ? $_GET['pagina'] : 'inicio';
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<!-- MENU LATERAL -->
<div class="sidebar">
    <div class="sidebar-logo">&#9776; Menu</div>
    <nav>
        <a href="?pagina=inicio"     class="<?php echo $pagina == 'inicio'     ? 'ativo' : ''; ?>">Início</a>
        <a href="?pagina=usuarios"   class="<?php echo $pagina == 'usuarios'   ? 'ativo' : ''; ?>">Usuários</a>
        <a href="?pagina=categorias" class="<?php echo $pagina == 'categorias' ? 'ativo' : ''; ?>">Categorias</a>
        <a href="?pagina=postagens"  class="<?php echo $pagina == 'postagens'  ? 'ativo' : ''; ?>">Postagens</a>
    </nav>
</div>

<!-- CONTEÚDO PRINCIPAL -->
<div class="conteudo">

    <?php if ($pagina == 'inicio'): ?>
    <!-- ==================== PÁGINA INÍCIO ==================== -->
        <h2>Bem-vindo ao Sistema</h2>
        <p>Selecione um módulo abaixo para começar.</p>
        <div class="cards">
            <div class="card">
                <h3>Módulo de Usuários</h3>
                <p>Gerencie o acesso e permissões do sistema nesta área.</p>
                <a href="?pagina=usuarios" class="btn">Acessar</a>
            </div>
            <div class="card">
                <h3>Módulo de Categorias</h3>
                <p>Cadastre e gerencie as categorias disponíveis no sistema.</p>
                <a href="?pagina=categorias" class="btn">Acessar</a>
            </div>
            <div class="card">
                <h3>Módulo de Postagens</h3>
                <p>Visualize postagens e acompanhe dados importantes.</p>
                <a href="?pagina=postagens" class="btn">Acessar</a>
            </div>
        </div>

    <?php elseif ($pagina == 'usuarios'): ?>
    <!-- ==================== PÁGINA USUÁRIOS ==================== -->
        <h2>Gestão de Usuários</h2>
        <p>Visualize e gerencie as permissões dos usuários do sistema.</p>

        <!-- Tabela — o JavaScript preenche o <tbody> -->
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Acesso</th>
                    <th>Status</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody id="tabela-usuarios">
                <!-- Preenchido pelo script.js -->
            </tbody>
        </table>

        <div style="text-align:right; margin-top:15px;">
            <button class="btn" onclick="abrirModal('usuarios')">+ Adicionar Usuário</button>
        </div>

        <!-- MODAL USUÁRIOS -->
        <div id="modal-usuarios" class="modal">
            <div class="modal-caixa">
                <h3 id="modal-usuarios-titulo">Adicionar Usuário</h3>
                <input type="hidden" id="usuario-id">

                <label>Nome:</label>
                <input type="text" id="usuario-nome" placeholder="Digite o nome">

                <label>E-mail:</label>
                <input type="email" id="usuario-email" placeholder="Digite o e-mail">

                <label>Acesso:</label>
                <select id="usuario-acesso">
                    <option value="Administrador">Administrador</option>
                    <option value="Editor">Editor</option>
                    <option value="Leitor">Leitor</option>
                </select>

                <label>Status:</label>
                <select id="usuario-status">
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                </select>

                <div class="modal-botoes">
                    <button class="btn" onclick="salvarUsuario()">Salvar</button>
                    <button class="btn btn-cancelar" onclick="fecharModal('usuarios')">Cancelar</button>
                </div>
            </div>
        </div>

    <?php elseif ($pagina == 'categorias'): ?>
    <!-- ==================== PÁGINA CATEGORIAS ==================== -->
        <h2>Gestão de Categorias</h2>
        <p>Visualize e gerencie as categorias cadastradas no sistema.</p>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Descrição</th>
                    <th>Status</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody id="tabela-categorias">
                <!-- Preenchido pelo script.js -->
            </tbody>
        </table>

        <div style="text-align:right; margin-top:15px;">
            <button class="btn" onclick="abrirModal('categorias')">+ Adicionar Categoria</button>
        </div>

        <!-- MODAL CATEGORIAS -->
        <div id="modal-categorias" class="modal">
            <div class="modal-caixa">
                <h3 id="modal-categorias-titulo">Adicionar Categoria</h3>
                <input type="hidden" id="categoria-id">

                <label>Nome:</label>
                <input type="text" id="categoria-nome" placeholder="Nome da categoria">

                <label>Descrição:</label>
                <input type="text" id="categoria-descricao" placeholder="Descrição da categoria">

                <label>Status:</label>
                <select id="categoria-status">
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                </select>

                <div class="modal-botoes">
                    <button class="btn" onclick="salvarCategoria()">Salvar</button>
                    <button class="btn btn-cancelar" onclick="fecharModal('categorias')">Cancelar</button>
                </div>
            </div>
        </div>

    <?php elseif ($pagina == 'postagens'): ?>
    <!-- ==================== PÁGINA POSTAGENS ==================== -->
        <h2>Gestão de Postagens</h2>
        <p>Visualize e gerencie as postagens do sistema.</p>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Categoria</th>
                    <th>Autor</th>
                    <th>Status</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody id="tabela-postagens">
                <!-- Preenchido pelo script.js -->
            </tbody>
        </table>

        <div style="text-align:right; margin-top:15px;">
            <button class="btn" onclick="abrirModal('postagens')">+ Adicionar Postagem</button>
        </div>

        <!-- MODAL POSTAGENS -->
        <div id="modal-postagens" class="modal">
            <div class="modal-caixa">
                <h3 id="modal-postagens-titulo">Adicionar Postagem</h3>
                <input type="hidden" id="postagem-id">

                <label>Título:</label>
                <input type="text" id="postagem-titulo" placeholder="Título da postagem">

                <label>Categoria:</label>
                <input type="text" id="postagem-categoria" placeholder="Ex: Tecnologia">

                <label>Autor:</label>
                <input type="text" id="postagem-autor" placeholder="Nome do autor">

                <label>Status:</label>
                <select id="postagem-status">
                    <option value="Publicado">Publicado</option>
                    <option value="Rascunho">Rascunho</option>
                </select>

                <div class="modal-botoes">
                    <button class="btn" onclick="salvarPostagem()">Salvar</button>
                    <button class="btn btn-cancelar" onclick="fecharModal('postagens')">Cancelar</button>
                </div>
            </div>
        </div>

    <?php endif; ?>

</div>

<!-- RODAPÉ -->
<footer>
    <p>&copy; 2026 - Desenvolvimento na sala de Web I</p>
</footer>

<script src="script.js"></script>
</body>
</html>
