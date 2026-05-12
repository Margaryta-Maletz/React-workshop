import { useState } from 'react'
import Counter from '../../components/Counter/Counter'
import TodoList from '../../components/TodoList/TodoList'
import Rating from '../../components/Rating/Rating'
import Modal from '../../components/Modal/Modal'

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="home">
      <h1>Get started</h1>

      <Counter />
      <TodoList />
      <Rating />

      <p>
        <a
          href="#info"
          onClick={(e) => {
            e.preventDefault()
            setIsModalOpen(true)
          }}
        >
          Show info
        </a>
      </p>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Information"
      >
        <p>This is a simple informational modal opened from a link.</p>
      </Modal>
    </section>
  )
}

export default Home
