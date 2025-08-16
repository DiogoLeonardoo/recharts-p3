"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DisciplinaData {
  curso: string;
  quantidade_disciplinas: number;
}

export default function Home() {
  const [data, setData] = useState<DisciplinaData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<DisciplinaData[]>(
          "https://api-p3-production.up.railway.app/disciplinas/estatisticas/disciplinas"
        );
        setData(response.data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar os dados.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "2rem", height: "100vh", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Quantidade de Disciplinas por Curso</h2>

      {loading && <p>Carregando...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && data.length > 0 && (
        <div style={{ width: "80%", maxWidth: "100%" }}>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart 
              layout="vertical" 
              data={data} 
              margin={{ top: 20, right: 30, left: 120, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                type="number" 
              />
              <YAxis 
                dataKey="curso" 
                type="category" 
                tick={{ fontSize: 12 }}
                width={100}
              />
              <Tooltip />
              <Bar dataKey="quantidade_disciplinas" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {!loading && !error && data.length === 0 && <p>Nenhum dado disponível.</p>}
    </div>
  );
}
