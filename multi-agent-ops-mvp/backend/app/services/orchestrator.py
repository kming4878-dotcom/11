from agents.data_agent import run_data_agent
from agents.strategy_agent import run_strategy_agent
from agents.report_agent import run_report_agent

def run_workflow(payload):

    data_result = run_data_agent(payload)

    strategy_result = run_strategy_agent(data_result)

    report_result = run_report_agent(strategy_result)

    return {
        "data_analysis": data_result,
        "strategy": strategy_result,
        "report": report_result
    }