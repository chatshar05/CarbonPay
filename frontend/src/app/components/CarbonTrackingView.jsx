import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "./ui/card";
import { Progress } from "./ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const CATEGORY_COLORS = {
  electricity: "#f59e0b",
  broadband: "#6366f1",
  gas: "#ef4444",
  other: "#64748b"
};

export function CarbonTrackingView() {

  const [transactions, setTransactions] = useState([]);

  const loadTransactions = () => {

    const stored = localStorage.getItem("transactions");

    if (stored) {
      setTransactions(JSON.parse(stored));
    } else {
      setTransactions([]);
    }

  };

  useEffect(() => {

    loadTransactions();

    window.addEventListener("transactionUpdate", loadTransactions);

    return () => {
      window.removeEventListener("transactionUpdate", loadTransactions);
    };

  }, []);

  /* ---------- TOTAL EMISSIONS ---------- */

  const totalEmissions = transactions.reduce(
    (sum, t) => sum + (Number(t.carbonEmission) || 0),
    0
  );

  /* ---------- CATEGORY BREAKDOWN ---------- */

  const emissionsMap = {};

  transactions.forEach((t) => {

    const category = t.category || "other";
    const emission = Number(t.carbonEmission) || 0;

    if (!emissionsMap[category]) {
      emissionsMap[category] = 0;
    }

    emissionsMap[category] += emission;

  });

  const emissionsByCategory = Object.keys(emissionsMap).map((key) => ({
    category: key,
    emission: emissionsMap[key]
  }));

  /* ---------- DAILY AVERAGE ---------- */

  const uniqueDays = new Set(transactions.map(t => t.date)).size;

  const dailyAverage = uniqueDays > 0
    ? totalEmissions / uniqueDays
    : 0;

  /* ---------- GOAL ---------- */

  const monthlyGoal = 300;
  const progressPercentage = (totalEmissions / monthlyGoal) * 100;

  const treesNeeded = Math.ceil(totalEmissions / 21);

  /* ---------- CHART DATA ---------- */

  const barChartData = emissionsByCategory.map((item) => ({
    category: item.category,
    emission: item.emission
  }));

  const pieChartData = emissionsByCategory.map((item) => ({
    name: item.category,
    value: item.emission,
    color: CATEGORY_COLORS[item.category] || "#6b7280"
  }));

  return (

    <div className="space-y-6">

      {/* SUMMARY CARDS */}

      <div className="grid gap-4 md:grid-cols-3">

        <Card>
          <CardHeader>
            <CardTitle>Total Emissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {(totalEmissions || 0).toFixed(2)} kg
            </div>
            <p className="text-sm text-muted-foreground">
              CO₂ from all transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Average</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">
              {(dailyAverage || 0).toFixed(2)} kg
            </div>
            <p className="text-sm text-muted-foreground">Per day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trees Needed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{treesNeeded}</div>
            <p className="text-sm text-muted-foreground">
              To offset CO₂
            </p>
          </CardContent>
        </Card>

      </div>

      {/* GOAL */}

      <Card>
        <CardHeader>
          <CardTitle>Monthly Carbon Goal</CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercentage}/>
        </CardContent>
      </Card>

      {/* CHARTS */}

      <div className="grid md:grid-cols-2 gap-6">

        {/* BAR CHART */}

        <Card>

          <CardHeader>
            <CardTitle>Emissions by Category</CardTitle>
          </CardHeader>

          <CardContent>

            {barChartData.length > 0 ? (

              <ResponsiveContainer width="100%" height={300}>

                <BarChart data={barChartData}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="category"/>

                  <YAxis/>

                  <Tooltip/>

                  <Bar dataKey="emission" fill="#10b981"/>

                </BarChart>

              </ResponsiveContainer>

            ) : (
              <div>No transaction data yet</div>
            )}

          </CardContent>

        </Card>

        {/* PIE CHART */}

        <Card>

          <CardHeader>
            <CardTitle>Category Distribution</CardTitle>
          </CardHeader>

          <CardContent>

            {pieChartData.length > 0 ? (

              <ResponsiveContainer width="100%" height={300}>

                <PieChart>

                  <Pie
                    data={pieChartData}
                    dataKey="value"
                    outerRadius={90}
                  >

                    {pieChartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color}/>
                    ))}

                  </Pie>

                  <Tooltip/>

                </PieChart>

              </ResponsiveContainer>

            ) : (
              <div>No transaction data yet</div>
            )}

          </CardContent>

        </Card>

      </div>

    </div>

  );

}