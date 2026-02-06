import styles from './login.module.scss';

const Login = () => {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1>Login</h1>
                <form className={styles.form}>
                    <div className={styles.inputContainer}>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" className={styles.input} />
                    </div>
                    <div className={styles.inputContainer}>
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" className={styles.input} />
                    </div>
                    <button type="submit" className={styles.button}>Login</button>
                </form>
                <p>Don't have an account? <a href="/register" className={styles.link}>Register</a></p>
            </div>
        </div>
    )
}

export default Login