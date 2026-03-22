# 📋 Instruções de Deploy no GitHub Pages

## ✅ Passo a Passo Completo

### 1. **Baixar o Projeto**
- Baixe o arquivo zipado do projeto
- Descompacte em uma pasta no seu computador

### 2. **Preparar o Repositório GitHub**
- Abra seu repositório `hamburgueria-artesanal` no GitHub
- Vá para **Settings → Pages**
- Em **"Build and deployment"**, mude para **"GitHub Actions"** (não mais `/docs`)
- Clique em **Save**

### 3. **Fazer Upload do Projeto**
Abra o terminal na pasta do projeto e execute:

```bash
# Inicializar git (se ainda não estiver)
git init

# Adicionar o repositório remoto
git remote add origin https://github.com/jvmazero/hamburgueria-artesanal.git

# Adicionar todos os arquivos
git add .

# Fazer o primeiro commit
git commit -m "Projeto cardápio hamburgueria completo"

# Fazer o push para GitHub
git push -u origin main
```

### 4. **GitHub Actions Vai Fazer o Resto**
- Assim que você faz o `git push`, o GitHub Actions vai:
  1. ✅ Compilar o projeto React
  2. ✅ Gerar a pasta `dist/` com os arquivos prontos
  3. ✅ Fazer o deploy automático para GitHub Pages

### 5. **Verificar o Deploy**
- Aguarde 2-3 minutos
- Vá para **Settings → Pages** no GitHub
- Você verá a mensagem: "Your site is live at `https://jvmazero.github.io/hamburgueria-artesanal/`"
- Clique no link para acessar seu site! 🚀

---

## 🔄 Próximas Atualizações

Toda vez que você quiser atualizar o site:

1. Faça as mudanças no código
2. Execute:
   ```bash
   git add .
   git commit -m "Descrição da mudança"
   git push
   ```
3. O GitHub Actions vai compilar e fazer o deploy automaticamente!

---

## ⚠️ Importante

- **Não delete a pasta `.github/workflows/`** - ela contém o arquivo de automação
- **Não mude a configuração do GitHub Pages** - deixe como "GitHub Actions"
- Se algo der errado, verifique a aba **Actions** no seu repositório para ver os logs

---

## 📞 Suporte

Se tiver dúvidas, verifique:
- A aba **Actions** no GitHub para ver se o build passou
- Se todos os arquivos foram enviados (verifique a aba **Code**)
- Se a branch é `main` (não `master`)

Boa sorte! 🍔
