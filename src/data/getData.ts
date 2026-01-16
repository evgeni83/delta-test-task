export interface Data {
    id: number;
    name: string;
    weekDay: number;
    chartData: number[];
}

export const getData = (): Data[] => {
    return [
        {
            id: 1,
            name: "Выручка, руб",
            weekDay: 480521,
            chartData: [420000, 450000, 480000, 470000, 480521, 500521]
        },
        {
            id: 2,
            name: "Наличные",
            weekDay: 300000,
            chartData: [290000, 295000, 300000, 300000, 300000, 300000]
        },
        {
            id: 3,
            name: "Безналичный расчет",
            weekDay: 100000,
            chartData: [90000, 95000, 98000, 100000, 99000, 100000]
        },
        {
            id: 4,
            name: "Кредитные карты",
            weekDay: 100521,
            chartData: [95000, 98000, 100000, 100200, 100500, 100521]
        },
        {
            id: 5,
            name: "Средний чек, руб",
            weekDay: 900,
            chartData: [800, 850, 900, 1100, 900, 1300]
        },
        {
            id: 6,
            name: "Средний гость, руб",
            weekDay: 800,
            chartData: [750, 780, 800, 900, 800, 1200]
        },
        {
            id: 7,
            name: "Удаления из чека (после оплаты), руб",
            weekDay: 900,
            chartData: [1200, 1150, 1100, 1050, 1100, 1000]
        },
        {
            id: 8,
            name: "Удаления из чека (до оплаты), руб",
            weekDay: 900,
            chartData: [1200, 1150, 1100, 1050, 1300, 1300]
        },
        {
            id: 9,
            name: "Количество чеков",
            weekDay: 34,
            chartData: [30, 32, 36, 35, 36, 34]
        },
        {
            id: 10,
            name: "Количество гостей",
            weekDay: 32,
            chartData: [30, 32, 36, 35, 36, 34]
        },
    ];
}
