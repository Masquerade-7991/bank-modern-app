import { clients } from "../constants"
import styles from "../style"

const Clients = () => (
  <section className={`${styles.flexCenter} my-4`}>
    <div className={`${styles.flexCenter} flex-wrap w-full`}>
      {clients.map((client) => (
        <div
          key={client.id}
          className={`flex-1 flex ${styles.flexCenter} min-w-48`}
        >
          <img
            src={client.logo}
            alt="client"
            className="sm:w-48 w-25 object-contain  grayscale opacity-70
  transition-all duration-300
  hover:grayscale-0 hover:opacity-100
  hover:scale-110 hover:animate-glow md:hover:animate-glow
"
          />
        </div>
      ))}
    </div>
  </section>
);


export default Clients