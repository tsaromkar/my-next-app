"use client";
import { useRouter } from 'next/navigation';
import styles from './CustomButton.module.scss';

export const CustomButton = ({ path, children }) => {
    const router = useRouter();

    return (
        <button onClick={() => router.push(path)} className={styles.btn}>{children}</button>
    )
}

