import {type FC, Fragment} from "react";
import type {Data} from "../data/getData.ts";
import {formatNumber} from "../helpers/formatNumber.ts";
import {ChartComponent} from "./ChartComponent.tsx";
import {getChangeStatus} from "../helpers/getChangeStatus.ts";
import {getChartColor} from "../helpers/getChartColor.ts";

export const TableRow: FC<{
    row: Data;
    isActive: boolean;
    onToggle: (id: number) => void
}> = ({ row, isActive, onToggle }) => {
    const current = row.chartData[row.chartData.length - 1] || 0;
    const yesterday = row.chartData[row.chartData.length - 2] || 0;
    const change = yesterday !== 0
        ? Math.round(((current - yesterday) / yesterday) * 100)
        : 0;

    const status = getChangeStatus(change);

    return (
        <Fragment>
            <tr
                className={`data-row ${isActive ? 'active' : ''}`}
                onClick={() => onToggle(row.id)}
            >
                <td className="cell-name">{row.name}</td>
                <td className="cell-value bg-highlight">{formatNumber(current)}</td>
                <td className={`cell-value bg-status ${status}`}>
                    <div className="value-with-change">
                        <span>{formatNumber(yesterday)}</span>
                        <span className={`percent-pill ${status}`}>
                            {change > 0 ? `+${change}` : change}%
                        </span>
                    </div>
                </td>
                <td className="cell-value bg-reference">{formatNumber(row.weekDay)}</td>
            </tr>
            {isActive && (
                <tr className="chart-row">
                    <td colSpan={4}>
                        <div className="chart-container">
                            <ChartComponent
                                data={row.chartData}
                                color={getChartColor(change)}
                            />
                        </div>
                    </td>
                </tr>
            )}
        </Fragment>
    );
};
