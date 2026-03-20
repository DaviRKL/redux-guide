import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
// Components
import Cart from '../cart/index'
// Styles
import * as Styles from './styles'

import { selectProductsCount } from '../../redux/cart/cart.selectors'

function Header() {
  const [cartIsVisible, setCartIsVisible] = useState(false)

  const { currentUser } = useSelector((rootReducer) => rootReducer.userReducer)
  const { products } = useSelector((rootReducer) => rootReducer.cartReducer)
  const { logInUser, logOutUser } = useSelector(
    (rootReducer) => rootReducer.userReducer
  )

  const dispatch = useDispatch()

  const productsCount = useSelector(selectProductsCount)

  const handleCartClick = () => {
    setCartIsVisible(true)
  }

  const handleLoginClick = () => {
    dispatch(
      logInUser({
        name: 'Agx',
        email: 'agx@example.com'
      })
    )
  }

  const handleLogoutClick = () => {}

  return (
    <Styles.Container>
      <Styles.Logo>Redux Shopping</Styles.Logo>
      <Styles.Buttons>
        {currentUser ? (
          <div>{currentUser.name}</div>
        ) : (
          <div onClick={handleLoginClick}>Login</div>
        )}
        <div onClick={handleCartClick}>Carrinho ({productsCount})</div>
      </Styles.Buttons>

      <Cart isVisible={cartIsVisible} setIsVisible={setCartIsVisible} />
    </Styles.Container>
  )
}

export default Header
