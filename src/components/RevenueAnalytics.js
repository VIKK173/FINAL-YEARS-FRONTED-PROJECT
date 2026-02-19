import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaChartLine, FaChartBar, FaChartPie, FaMoneyBillWave, FaUsers, FaBox, FaCalendar, FaDownload, FaFilter, FaStar, FaClock, FaCheckCircle, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';

const AnalyticsContainer = styled.div`
  padding: 2rem;
  background: #f8fafc;
  border-radius: 15px;
`;

const AnalyticsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const AnalyticsTitle = styled.h2`
  font-size: 1.8rem;
  color: #1a1a1a;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const DateFilter = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 10px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const ExportButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
  }
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const MetricCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  text-align: center;
`;

const MetricValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.color || '#1a1a1a'};
  margin-bottom: 0.5rem;
`;

const MetricLabel = styled.div`
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const MetricChange = styled.div`
  font-size: 0.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const ChartCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
`;

const ChartTitle = styled.h3`
  font-size: 1.2rem;
  color: #1a1a1a;
  margin: 0 0 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ChartContainer = styled.div`
  height: 300px;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  border-left: 2px solid #e5e7eb;
  border-bottom: 2px solid #e5e7eb;
  padding: 1rem;
`;

const Bar = styled.div`
  width: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 5px 5px 0 0;
  position: relative;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  }
`;

const BarLabel = styled.div`
  position: absolute;
  bottom: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  color: #6b7280;
  white-space: nowrap;
`;

const BarValue = styled.div`
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  font-weight: 600;
  color: #1a1a1a;
`;

const PieChartContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  position: relative;
`;

const PieChart = styled.div`
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: conic-gradient(
    #667eea 0deg 108deg,
    #10b981 108deg 180deg,
    #f59e0b 180deg 252deg,
    #ef4444 252deg 360deg
  );
  position: relative;
`;

const PieCenter = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100px;
  height: 100px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #1a1a1a;
`;

const Legend = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LegendColor = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: ${props => props.color};
`;

const LegendLabel = styled.div`
  font-size: 0.9rem;
  color: #374151;
`;

const TableContainer = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.th`
  padding: 1rem;
  text-align: left;
  background: #f8fafc;
  font-weight: 600;
  color: #374151;
  border-bottom: 2px solid #e5e7eb;
`;

const TableCell = styled.td`
  padding: 1rem;
  border-bottom: 1px solid #e5e7eb;
`;

const TableRow = styled.tr`
  &:hover {
    background: #f8fafc;
  }
`;

const RevenueAnalytics = () => {
  const [timeRange, setTimeRange] = useState('month');
  const [metrics, setMetrics] = useState({
    totalRevenue: 2847500,
    revenueGrowth: 12.5,
    averageOrderValue: 825,
    orderGrowth: 8.3,
    activeUsers: 1247,
    userGrowth: 15.2,
    conversionRate: 3.8,
    conversionGrowth: 0.5
  });

  const monthlyData = [
    { month: 'Jan', revenue: 450000, bookings: 523 },
    { month: 'Feb', revenue: 520000, bookings: 634 },
    { month: 'Mar', revenue: 480000, bookings: 589 },
    { month: 'Apr', revenue: 610000, bookings: 712 },
    { month: 'May', revenue: 590000, bookings: 687 },
    { month: 'Jun', revenue: 680000, bookings: 789 }
  ];

  const serviceCategories = [
    { name: 'Plumbing', percentage: 20, color: '#667eea' },
    { name: 'Electrician', percentage: 18, color: '#10b981' },
    { name: 'House Cleaning', percentage: 25, color: '#f59e0b' },
    { name: 'Others', percentage: 37, color: '#ef4444' }
  ];

  const topServices = [
    { name: 'House Cleaning', bookings: 245, revenue: 146755, growth: 12.5 },
    { name: 'Plumbing', bookings: 189, revenue: 84861, growth: 8.3 },
    { name: 'AC Repair & Installation', bookings: 167, revenue: 49933, growth: 15.7 },
    { name: 'Electrician', bookings: 143, revenue: 57057, growth: -2.1 },
    { name: 'Home Sanitization', bookings: 98, revenue: 78242, growth: 6.8 }
  ];

  const handleExport = () => {
    toast.info('Exporting analytics report...');
  };

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  return (
    <AnalyticsContainer>
      <AnalyticsHeader>
        <AnalyticsTitle>
          <FaChartLine />
          Analytics & Reports
        </AnalyticsTitle>
        <FilterContainer>
          <DateFilter value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </DateFilter>
          <ExportButton onClick={handleExport}>
            <FaDownload /> Export Report
          </ExportButton>
        </FilterContainer>
      </AnalyticsHeader>

      <MetricsGrid>
        <MetricCard>
          <MetricValue color="#10b981">₹{(metrics.totalRevenue / 100000).toFixed(1)}L</MetricValue>
          <MetricLabel>Total Revenue</MetricLabel>
          <MetricChange positive={metrics.revenueGrowth > 0}>
            <FaStar />
            {metrics.revenueGrowth}% from last period
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricValue color="#667eea">₹{metrics.averageOrderValue}</MetricValue>
          <MetricLabel>Average Order Value</MetricLabel>
          <MetricChange positive={metrics.orderGrowth > 0}>
            <FaStar />
            {metrics.orderGrowth}% from last period
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricValue color="#f59e0b">{metrics.activeUsers}</MetricValue>
          <MetricLabel>Active Users</MetricLabel>
          <MetricChange positive={metrics.userGrowth > 0}>
            <FaStar />
            {metrics.userGrowth}% from last period
          </MetricChange>
        </MetricCard>

        <MetricCard>
          <MetricValue color="#ef4444">{metrics.conversionRate}%</MetricValue>
          <MetricLabel>Conversion Rate</MetricLabel>
          <MetricChange positive={metrics.conversionGrowth > 0}>
            <FaStar />
            {metrics.conversionGrowth}% from last period
          </MetricChange>
        </MetricCard>
      </MetricsGrid>

      <ChartsGrid>
        <ChartCard>
          <ChartTitle>
            <FaChartBar />
            Revenue Trend
          </ChartTitle>
          <ChartContainer>
            {monthlyData.map((data, index) => (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Bar 
                  style={{ height: `${(data.revenue / maxRevenue) * 250}px` }}
                  title={`${data.month}: ₹${data.revenue.toLocaleString()}`}
                >
                  <BarValue>₹{(data.revenue / 1000).toFixed(0)}K</BarValue>
                  <BarLabel>{data.month}</BarLabel>
                </Bar>
              </div>
            ))}
          </ChartContainer>
        </ChartCard>

        <ChartCard>
          <ChartTitle>
            <FaChartPie />
            Service Categories Distribution
          </ChartTitle>
          <PieChartContainer>
            <PieChart>
              <PieCenter>Total</PieCenter>
            </PieChart>
            <Legend>
              {serviceCategories.map((category, index) => (
                <LegendItem key={index}>
                  <LegendColor color={category.color} />
                  <LegendLabel>{category.name} ({category.percentage}%)</LegendLabel>
                </LegendItem>
              ))}
            </Legend>
          </PieChartContainer>
        </ChartCard>
      </ChartsGrid>

      <TableContainer>
        <ChartTitle>
          <FaChartLine />
          Top Performing Services
        </ChartTitle>
        <Table>
          <thead>
            <tr>
              <TableHeader>Service Name</TableHeader>
              <TableHeader>Bookings</TableHeader>
              <TableHeader>Revenue</TableHeader>
              <TableHeader>Growth</TableHeader>
              <TableHeader>Trend</TableHeader>
            </tr>
          </thead>
          <tbody>
            {topServices.map((service, index) => (
              <TableRow key={index}>
                <TableCell>{service.name}</TableCell>
                <TableCell>{service.bookings}</TableCell>
                <TableCell>₹{service.revenue.toLocaleString()}</TableCell>
                <TableCell>
                  <MetricChange positive={service.growth > 0}>
                    {service.growth > 0 ? <FaStar /> : <FaTimes />}
                    {Math.abs(service.growth)}%
                  </MetricChange>
                </TableCell>
                <TableCell>
                  <div style={{ 
                    width: '100px', 
                    height: '8px', 
                    background: '#e5e7eb', 
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${Math.abs(service.growth) * 5}%`,
                      height: '100%',
                      background: service.growth > 0 ? '#10b981' : '#ef4444',
                      borderRadius: '4px'
                    }} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableContainer>
    </AnalyticsContainer>
  );
};

export default RevenueAnalytics;
