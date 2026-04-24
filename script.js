// Função que será chamada quando clicar no botão
// Função: um bloco de código reutilizável que executa uma tarefa específica
function calcular(){
    // ============================================================================
    // 1. PEGAR OS ELEMENTOS DA TELA
    // ============================================================================

    // Aqui pegamos cada checkbox pelo Id
    let burguer = document.getElementById("burguer") 
    let fries = document.getElementById("fries")
    let nugget = document.getElementById("nugget")
    let pizza = document.getElementById("pizza")
    let icecream = document.getElementById("icecream")
    let coke = document.getElementById("coke")
    let frutas = document.getElementById("frutas")

    // ============================================================================
    // 2. VARIÁVEIS INICIAIS
    // ============================================================================

    // Total começa com 0
    let total = 0
    // String para guardar os itens escolhidos
    let itens = ""

    // ============================================================================
    // 3. VERIFICAR CADA PRODUTO
    // ============================================================================
    // Se o checkbox estiver marcado  (true)
    if(burguer.checked){
        total = total +25 // Soma o valor do hambúrguer
        itens = itens + "Hambúrguer<br>" // Adiciona ao texto dos produtos
    }
    if(fries.checked){
        total = total + 20
        itens = itens + "Batata frita (G)<br>"
    }
    if(nugget.checked){
        total = total + 67.67
        itens = itens + "Nugget (1 Uni.)<br>"
    }
    if(pizza.checked){
        total = total + 90
        itens = itens + "Pizza (Família)"
    }
    if(icecream.checked){
        total = total + 16
        itens = itens + "Sorvete de morango<br>"
    }
    if(coke.checked){
        total = total + 12
        itens = itens + "Coca-Cola<br>"
    }
    if(frutas.checked){
        total = total + 24
        itens = itens + "Salada de frutas do Cariani"
    }
    
    // ============================================================================
    // 4. PEGAR DIV DO RESULTADO
    // ============================================================================
    let resultado = document.getElementById("resultado")

    // ============================================================================
    // 5. VALIDAÇÃO
    // ============================================================================
    // Se não escolheu nada
    if(total === 0){
        resultado.innerHTML = "Escolha pelo menos 1 item."
        return // Para função aqui
    }

    // ============================================================================
    // 6. DESCONTO
    // ============================================================================
    let subtotal = total
    let desconto = 0
    // Se o valor dor maior ou igual a 30, aplicamos o desconto de 10%
    if(subtotal >= 30){
        desconto = subtotal * 0.05 // 5%
    }

    // ============================================================================
    // 7. ENTREGA 
    // ============================================================================
    let entrega = 5
    // Se passar 50 -> entrega grátis
    if(subtotal - desconto >= 100){
        entrega = 0
    }

    // ============================================================================
    // 8. TOTAL FINAL
    // ============================================================================
    let totalFinal = subtotal - desconto + entrega

    // ============================================================================
    // 9. MOSTRAR O RESULTADO
    // ============================================================================
    resultado.innerHTML =
    "<strong>Itens:</strong><br>" + itens + 
    "<br> Subtotal: R$" + subtotal.toFixed(2) +
    "<br> Desconto: R$" + desconto.toFixed(2) +
    "<br> Entrega: R$" + entrega.toFixed(2) +
    "<br><strong> Total: R$" + totalFinal.toFixed(2) +
    "</strong>"
}