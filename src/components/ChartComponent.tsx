import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts";

export const ChartComponent = ({data, color}: { data: number[], color: string }) => {
    const options = {
        chart: {
            type: 'spline',
            height: 250,
            backgroundColor: 'transparent'
        },
        title: {text: ''},
        xAxis: {categories: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сегодня'], visible: false},
        yAxis: {title: {text: ''}, gridLineWidth: 0, visible: true},
        legend: {enabled: false},
        credits: {enabled: false},
        plotOptions: {
            spline: {
                marker: {enabled: true, radius: 4},
                lineWidth: 3
            }
        },
        series: [{
            name: 'Значение',
            data: data,
            color: color
        }]
    };

    return <HighchartsReact highcharts={Highcharts} options={options}/>;
};
