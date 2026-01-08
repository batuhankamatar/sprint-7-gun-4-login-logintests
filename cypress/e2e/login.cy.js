describe('Login Testleri', () => {
  it('Form başarılı doldurulduğunda success sayfası açılıyor', () => {
    cy.visit('http://localhost:5173')
    //Her input'un doğru girildiği durum
    cy.get('#email').type('test@test.com')
    cy.get('#password').type('Sifre123')
    cy.get('#terms').check()
    cy.get('button').click()
    cy.contains('Giriş başarılı, hoş geldiniz.').should('be.visible')
  })

  it('Hatalı durumlarda beklenen hata mesajları görünüyor ve buton disabled kalıyor', () => {
    cy.visit('http://localhost:5173')

    //E-mail yanlış girildi. Hata mesajı ve buton kontrolü
    cy.get('#email').type('yanlis-email')
    cy.contains('Lütfen geçerli bir e-mail adresi girin.').should('be.visible')
    cy.get('button').should('be.disabled')

    //E-mail ve password yanlış. 2 hata mesajı
    cy.get('#password').type('123')
    cy.get('p').should('have.length', 2)
    cy.contains('Lütfen güçlü bir şifre girin.')

    //E-mail ve password doğru ancak terms unchecked
    cy.get('#email').clear().type('test@test.com')
    cy.get('#password').clear().type('Sifre123')
    cy.get('button').should('be.disabled')
  })
})