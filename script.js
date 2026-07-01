// ABRIR E FECHAR O MENU LATERAL CYBERPUNK

const btnToggle = document.getElementById('menu-toggle')
const sidebar = document.getElementById('sidebar');
const iconeBtn = btnToggle.querySelector('i');

btnToggle.addEventListener('click', () => {
    // Alterna a classe 'aberto' (se não tem, coloca; se tem, tira)
    sidebar.classList.toggle('aberto');

    // Troca o ícone de "Barrinhas" para "X" quando o menu abre
    if(sidebar.classList.contains('aberto')){
        iconeBtn.classList.remove('fa-bars');
        iconeBtn.classList.add('fa-xmark');
    }else{
       iconeBtn.classList.remove('fa-xmark');
        iconeBtn.classList.add('fa-bars'); 
    }
});

//  Fecha o menu automaticamente quando você clica em um link
const linksSidebar = document.querySelectorAll('.nav-cyber a');
linksSidebar.forEach(link => {
    link.addEventListener('click', () => {
        sidebar.classList.remove('aberto');
        iconeBtn.classList.remove('fa-xmark');
        iconeBtn.classList.add('fa-bars');
    });
});



// ==========================================
// 1. EFEITO DE SCROLL (REVELAR AO ROLAR)
// ==========================================
const observadorScroll = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel-scroll');

        } else {
            
            entrada.target.classList.remove('visivel-scroll'); 
        }
    });
}, {
    threshold: 0.1 // Ativa quando 10% do elemento aparecer na tela
});

const elementosOcultos = document.querySelectorAll('.oculto-scroll');
elementosOcultos.forEach((el) => observadorScroll.observe(el));


// ==========================================
// 2. EFEITO 3D HOVER (SEGUIR O MOUSE)
// ==========================================
const cards3D = document.querySelectorAll('.card-3d');

cards3D.forEach(card => {
    const cardInner = card.querySelector('.card-inner');

    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 20) * -1;
        const rotateY = (x - centerX) / 20;

        cardInner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        // Volta suavemente para o centro quando tira o mouse
        cardInner.style.transition = 'transform 0.5s ease';
        cardInner.style.transform = `rotateX(0deg) rotateY(0deg)`;
        
        // Remove a transição suave depois para não dar lag no movimento do mouse
        setTimeout(() => {
            cardInner.style.transition = 'box-shadow 0.3s';
        }, 500);
    });
});

















































