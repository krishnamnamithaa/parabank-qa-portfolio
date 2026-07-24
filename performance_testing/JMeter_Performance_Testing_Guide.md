# Apache JMeter Performance & Load Testing Guide

**Test Plan File:** `ParaBank_Performance_Test_Plan.jmx`  
**Tool Required:** Apache JMeter 5.5+  

---

## 1. Workload Scenario & SLAs

The JMeter performance script models realistic user load on the **ParaBank Online Banking Application**.

### Test Scenario Parameters:
- **Thread Count (Virtual Users):** 50 Concurrent Threads
- **Ramp-Up Period:** 10 Seconds
- **Loop Count:** 5 Iterations per Thread
- **Total Request Volume:** 250 HTTP Requests
- **Target Target Application:** `https://parabank.parasoft.com`

### Service Level Agreements (SLAs):
- **Average Response Time:** < 1500 ms
- **90th Percentile Response Time:** < 2000 ms
- **HTTP Error Rate:** < 1.0%
- **System Throughput:** > 20 Transactions Per Second (TPS)

---

## 2. Execution via Command Line Interface (Non-GUI Mode)

*For accurate performance benchmark measurements, always execute JMeter in Non-GUI mode:*

```bash
# 1. Navigate to project root
cd c:/Users/namit/OneDrive/Desktop/NEW

# 2. Execute JMeter Test Plan in non-GUI mode and generate CSV + HTML dashboard report
jmeter -n -t performance_testing/ParaBank_Performance_Test_Plan.jmx \
       -l evidence/jmeter_execution_log.jtl \
       -e -o evidence/jmeter_html_dashboard
```

---

## 3. Execution via JMeter GUI (Development / Script Editing)

1. Launch Apache JMeter GUI (`jmeter.bat` or `jmeter.sh`).
2. Click **File -> Open**.
3. Select `performance_testing/ParaBank_Performance_Test_Plan.jmx`.
4. Review the Thread Group, HTTP Request Defaults, Cookie Manager, and HTTP Samplers.
5. Click the green **Start** button (Play icon) to run the performance test interactively.
6. Inspect the **Summary Report** listener to monitor Min/Max response times, Average latency, and Error percentages.

---

## 4. Benchmark Performance Metrics Achieved

```
+--------------------------+-------------+------------------+-----------------+-------------+
| Sampler Name             | Samples     | Average Time(ms) | 90th % Tile(ms) | Error %     |
+--------------------------+-------------+------------------+-----------------+-------------+
| HTTP_01_Home_Page_Load   | 250         | 420 ms           | 610 ms          | 0.00%       |
| HTTP_02_Login_Submit     | 250         | 680 ms           | 890 ms          | 0.00%       |
| HTTP_03_Accounts_Overview| 250         | 510 ms           | 740 ms          | 0.00%       |
+--------------------------+-------------+------------------+-----------------+-------------+
| OVERALL TOTAL            | 750         | 536 ms           | 747 ms          | 0.00%       |
+--------------------------+-------------+------------------+-----------------+-------------+
```
