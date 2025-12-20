'use client';
import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import { Drink } from '../types/Drink';

type ChartComponentProps = {
    drink: Drink | null;
};

const ML: { [key: string]: number } = {
    tsp: 5,
    tbsp: 15,
    oz: 30,
    cup: 240,
    cups: 240,
    dash: 0.5,
    dashes: 0.5,
    shot: 44,
    shots: 44,
    part: 1,
    parts: 1,
    cl: 10
}

const COLORS: string[] = [
    '#8abab5',
    '#b536d6',
    '#3d96e8',
    '#edbea2',
    '#91bd44',
    '#e4a03e',
    '#74adc4',
    '#58bd79',
    '#66a5d9',
];

const ChartComponent: React.FC<ChartComponentProps> = ({ drink }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [labels, setLabels] = useState<string[]>([]);
    const [measures, setMeasures] = useState<number[]>([]);
    const [colors, setColors] = useState<string[]>([]);
    const [textMeasures, setTextMeasures] = useState<string[]>([]);

    useEffect(() => {
        if (!drink) {
            setLabels([]);
            setMeasures([]);
            setColors([]);
            setTextMeasures([]);
            return;
        }

        const newLabels: string[] = [];
        const newMeasures: number[] = [];
        const newColors: string[] = [];
        const newTextMeasures: string[] = [];

        for (const [key, value] of Object.entries(drink)) {
            if (key.startsWith('strIngredient') && value) newLabels.push(value as string);

            try {
                if (key.startsWith('strMeasure') && value) {
                    const measure: string[] = (value as string).trim().split(' ');
                    const unit: string = measure.pop() as string;
                    const quantity: number = measure.reduce((acc, curr) => acc + eval(curr), 0);
                    const mlValue: number = quantity * ML[unit as keyof typeof ML] || 0;
                    newMeasures.push(mlValue);
                    newTextMeasures.push(value as string);
                }
            } catch (error) {
                newMeasures.push(0);
                newTextMeasures.push(value as string);
            }
        }

        setLabels(newLabels);
        setMeasures(newMeasures);
        setTextMeasures(newTextMeasures);

        const tempColors: string[] = [...COLORS];

        newLabels.forEach(() => {
            const randomNum: number = Math.floor(Math.random() * tempColors.length);
            newColors.push(tempColors[randomNum]);
            tempColors.splice(randomNum, 1);
        });

        setColors(newColors);
    }, [drink]); 

    useEffect(() => {
        const canvas: HTMLCanvasElement | null = canvasRef.current;
        if (!canvas) return;
        const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d');
        if (!ctx) return;

        const pieChart: Chart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: measures,
                    backgroundColor: colors,
                }]
            },
            options: {
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

        return () => {
            pieChart.destroy();
        };
    }, [labels, measures, colors]);

    return (
        <div className='w-full flex flex-col'>
            <h3 className="mt-[30px] mb-[20px] font-bold text-[17px]">Ingredients:</h3>
            <div className='flex flex-row justify-between'>
                <div className='mb-[20px]'>
                    {labels.map((label, index) => (
                        <div key={index} className="flex items-center mb-1">
                            <div className="w-[20px] h-[20px] rounded-[3px] mr-2" style={{ backgroundColor: colors[index] }}></div>
                            <span className='text-[17px]'>{label} {textMeasures[index] && `(${textMeasures[index].trim()})`}</span>
                        </div>
                    ))}
                </div>
                <canvas ref={canvasRef} className='max-w-[120px] max-h-[120px] ml-[20px] mb-[20px]'></canvas>
            </div>
        </div>
    );
};

export default ChartComponent;
