import React, { useEffect, useRef, useState } from 'react';
import styles from './Chronicle.module.css';
import type { HistoryProps, HistoryLineItem } from '../../Interfaces';

const Chronicle: React.FC<HistoryProps> = ({ HistoryLines }) => {
    const mainRef = useRef<HTMLDivElement>(null);
    const [lineMetric, setLineMetric] = useState({ top: 0, height: 0, left: 0 });

    useEffect(() => {
        const wrapper = mainRef.current;
        if (!wrapper) return;

        const refreshPath = () => {
            const points = wrapper.querySelectorAll(`.${styles.jointPrimary}`);
            if (points.length < 2) return;
            const startPoint = points[0] as HTMLElement;
            const endPoint = points[points.length - 1] as HTMLElement;

            const wrapperRect = wrapper.getBoundingClientRect();
            const startRect = startPoint.getBoundingClientRect();
            const endRect = endPoint.getBoundingClientRect();

            setLineMetric({
                top: startRect.top - wrapperRect.top + startRect.height / 2,
                height: endRect.top - startRect.top,
                left: startRect.left - wrapperRect.left + startRect.width / 2
            });
        }

        refreshPath();
        window.addEventListener('resize', refreshPath);
        return () => window.removeEventListener('resize', refreshPath);
    }, [HistoryLines]);

    return (
        <div className={styles.chronicleWrapper}>
            <div className={styles.mainGrid} ref={mainRef}>
                <div className={styles.verticalConnector}
                    style={{ 
                        top: `${lineMetric.top}px`, 
                        height: `${lineMetric.height}px`, 
                        left: `${lineMetric.left}px`, 
                        transform: 'translateX(-50%)',
                        position: 'absolute'
                    }}
                ></div>
                {HistoryLines && HistoryLines.map((item: HistoryLineItem, idx: number) => (
                    <div key={idx} className={styles.milestoneRow}>
                        <div className={styles.dateSection}>
                            <div className={styles.linkGroup}>
                                <div className={`${styles.joint} ${styles.jointPrimary}`}></div>
                                <div className={styles.horizontalBar}></div>
                                <div className={`${styles.joint} ${styles.jointSecondary}`}></div>
                            </div>
                            <div className={styles.dateBadge}>
                                <img src={item.img} alt={item.year} className={styles.iconImg} />
                                <h1 className={styles.dateText}>{item.year}</h1>
                            </div>
                        </div>
                        <div className={styles.infoBox}>
                            <h2 className={styles.heading}>{item.title}</h2>
                            <p className={styles.summary}>{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Chronicle;