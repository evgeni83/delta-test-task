import {type FC, useState} from "react";
import type {Data} from "../data/getData.ts";
import {TableRow} from "./TableRow.tsx";

interface TableProps {
    data: Data[];
}

export const Table: FC<TableProps> = ({data}) => {
    const [activeRowId, setActiveRowId] = useState<number|null>(null);

    const handleRowClick = (id: number) => {
        setActiveRowId(activeRowId === id ? null : id);
    };

    return (
        <table className="stats-table">
            <thead>
            <tr>
                <th>Показатель</th>
                <th>Текущий день</th>
                <th>Вчера</th>
                <th>Этот день недели</th>
            </tr>
            </thead>
            <tbody>
            {data.map((row) => (
                <TableRow
                    key={row.id}
                    row={row}
                    isActive={activeRowId === row.id}
                    onToggle={handleRowClick}
                />
            ))}
            </tbody>
        </table>
    );
};
