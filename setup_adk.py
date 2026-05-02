#!/usr/bin/env python3
"""
Setup script for Google ADK (Agent Development Kit) and required dependencies
for integrating ADK Agents with Vibra AI application.
"""
import os
import subprocess
import sys

def check_python_version():
    """Check if Python version is 3.9 or higher."""
    if sys.version_info < (3, 9):
        print("Error: Python 3.9 or higher is required.")
        sys.exit(1)
    print(f"Python version {sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro} detected.")

def install_pip_dependencies():
    """Install required pip packages."""
    packages = [
        "google-generativeai",
        "google-cloud-aiplatform",
        "python-dotenv",
        "adk",
        "poetry"
    ]
    
    print(f"Installing packages: {', '.join(packages)}")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--upgrade"] + packages)
        print("Successfully installed all required dependencies.")
    except subprocess.CalledProcessError as e:
        print(f"Error installing dependencies: {e}")
        sys.exit(1)

def create_env_file():
    """Create a .env file with template values for ADK configuration."""
    env_content = """# ADK Environment Configuration
# Google Cloud / Vertex AI Configuration
GOOGLE_CLOUD_PROJECT_ID=""
VERTEX_AI_REGION="us-central1"
VERTEX_AI_ENDPOINT_ID=""
VERTEX_AI_API_KEY=""

# Gemini API Key
GEMINI_API_KEY=""

# ADK Configuration
ADK_MODEL_PROVIDER="vertex"  # or "gemini"
"""
    
    with open(".env.adk", "w") as f:
        f.write(env_content)
    
    print("Created .env.adk template file. Please update with your API keys.")

def setup_adk_agents():
    """Create directory structure for ADK agents."""
    agent_dirs = [
        "adk_agents/llm-auditor",
        "adk_agents/personalized-shopping",
        "adk_agents/customer-service",
        "adk_agents/brand-search-optimization",
    ]
    
    for directory in agent_dirs:
        os.makedirs(directory, exist_ok=True)
        
        # Create a README in each directory
        with open(f"{directory}/README.md", "w") as f:
            agent_name = directory.split("/")[-1]
            f.write(f"# {agent_name.replace('-', ' ').title()} Agent\n\n")
            f.write(f"This directory contains the implementation of the {agent_name.replace('-', ' ').title()} agent from Google ADK Samples.\n\n")
            f.write("For more information, visit: https://github.com/google/adk-samples/tree/main/agents/" + agent_name)
    
    print("Created ADK agent directories structure.")

def create_agent_connector():
    """Create a connector script to integrate ADK agents with Node.js application."""
    connector_content = """#!/usr/bin/env python3
"""\"
Agent connector script for integrating Google ADK agents with Vibra AI application.
This script provides an API to communicate with ADK agents from the Node.js application.
\"""
import os
import sys
import json
import argparse
import subprocess
from typing import Dict, Any

def get_agent_dir(agent_name: str) -> str:
    """Get the directory for a specific agent."""
    agent_dir = os.path.join("adk_agents", agent_name)
    if not os.path.isdir(agent_dir):
        raise ValueError(f"Agent directory not found: {agent_dir}")
    return agent_dir

def run_agent_command(agent_name: str, command: str, input_data: Dict[str, Any] = None) -> Dict[str, Any]:
    """Run a command for an ADK agent and return the result."""
    agent_dir = get_agent_dir(agent_name)
    
    # Create input JSON temp file if input data is provided
    input_file = None
    if input_data:
        input_file = os.path.join(agent_dir, "temp_input.json")
        with open(input_file, "w") as f:
            json.dump(input_data, f)
    
    # Construct command
    cmd = ["adk", command, agent_dir]
    if input_file:
        cmd.extend(["--input", input_file])
    
    try:
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        output = result.stdout.strip()
        
        # Clean up temp file
        if input_file and os.path.exists(input_file):
            os.unlink(input_file)
        
        try:
            return json.loads(output)
        except json.JSONDecodeError:
            return {"output": output}
            
    except subprocess.CalledProcessError as e:
        error_msg = e.stderr.strip() if e.stderr else str(e)
        return {"error": error_msg}

def main():
    parser = argparse.ArgumentParser(description="ADK Agent Connector")
    parser.add_argument("agent", choices=["llm-auditor", "personalized-shopping", "customer-service", "brand-search-optimization"], 
                        help="The agent to run")
    parser.add_argument("command", choices=["run", "test", "deploy"], 
                        help="The command to execute")
    parser.add_argument("--input", help="JSON string with input data")
    
    args = parser.parse_args()
    
    input_data = None
    if args.input:
        try:
            input_data = json.loads(args.input)
        except json.JSONDecodeError:
            print(json.dumps({"error": "Invalid JSON input"}))
            sys.exit(1)
    
    result = run_agent_command(args.agent, args.command, input_data)
    print(json.dumps(result))

if __name__ == "__main__":
    main()
"""
    
    with open("agent_connector.py", "w") as f:
        f.write(connector_content)
    
    # Make the file executable
    os.chmod("agent_connector.py", 0o755)
    
    print("Created agent_connector.py script for integrating ADK agents with Node.js.")

def create_node_integration():
    """Create a Node.js module to interface with the ADK agents."""
    node_code = """/**
 * ADK Agents Integration Module for Vibra AI
 * 
 * This module provides functions to interact with Google ADK Agents
 * through the Python connector script.
 */

import { spawn } from 'child_process';
import path from 'path';

/**
 * Interface for agent response
 */
interface AgentResponse {
  output?: string;
  error?: string;
  [key: string]: any;
}

/**
 * Available ADK agents
 */
type ADKAgent = 'llm-auditor' | 'personalized-shopping' | 'customer-service' | 'brand-search-optimization';

/**
 * Available agent commands
 */
type AgentCommand = 'run' | 'test' | 'deploy';

/**
 * Run an ADK agent with the specified command and input data
 * 
 * @param agent The agent to run
 * @param command The command to execute
 * @param inputData Optional input data for the agent
 * @returns Promise with the agent's response
 */
export async function runADKAgent(
  agent: ADKAgent,
  command: AgentCommand,
  inputData?: Record<string, any>
): Promise<AgentResponse> {
  return new Promise((resolve, reject) => {
    const args = [
      path.resolve(process.cwd(), 'agent_connector.py'),
      agent,
      command
    ];
    
    if (inputData) {
      args.push('--input', JSON.stringify(inputData));
    }
    
    const pythonProcess = spawn('python3', args);
    
    let stdout = '';
    let stderr = '';
    
    pythonProcess.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    pythonProcess.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error(`ADK agent process exited with code ${code}`);
        reject(new Error(`Agent execution failed: ${stderr}`));
        return;
      }
      
      try {
        const result = JSON.parse(stdout);
        resolve(result);
      } catch (err) {
        reject(new Error(`Failed to parse agent response: ${stdout}`));
      }
    });
  });
}

/**
 * Run the LLM Auditor agent to verify content
 * 
 * @param content The content to audit
 * @returns Promise with audit results
 */
export async function auditContent(content: string): Promise<AgentResponse> {
  return runADKAgent('llm-auditor', 'run', { content });
}

/**
 * Get personalized shopping recommendations
 * 
 * @param preferences User preferences and requirements
 * @returns Promise with shopping recommendations
 */
export async function getShoppingRecommendations(preferences: Record<string, any>): Promise<AgentResponse> {
  return runADKAgent('personalized-shopping', 'run', preferences);
}

/**
 * Get customer service assistance
 * 
 * @param query The customer query
 * @returns Promise with customer service response
 */
export async function getCustomerService(query: string): Promise<AgentResponse> {
  return runADKAgent('customer-service', 'run', { query });
}

/**
 * Optimize brand search results
 * 
 * @param searchData Search parameters and product data
 * @returns Promise with optimized search results
 */
export async function optimizeBrandSearch(searchData: Record<string, any>): Promise<AgentResponse> {
  return runADKAgent('brand-search-optimization', 'run', searchData);
}

export default {
  runADKAgent,
  auditContent,
  getShoppingRecommendations,
  getCustomerService,
  optimizeBrandSearch
};
"""
    
    os.makedirs("client/src/lib", exist_ok=True)
    with open("client/src/lib/adkAgents.ts", "w") as f:
        f.write(node_code)
    
    print("Created adkAgents.ts module for Node.js integration.")

def main():
    """Main setup function."""
    print("Setting up Google ADK and Agent Integration for Vibra AI...")
    
    check_python_version()
    install_pip_dependencies()
    create_env_file()
    setup_adk_agents()
    create_agent_connector()
    create_node_integration()
    
    print("\nSetup completed successfully!")
    print("\nNext steps:")
    print("1. Update the .env.adk file with your Google Cloud and API credentials")
    print("2. Download the ADK agent samples from GitHub:")
    print("   git clone https://github.com/google/adk-samples.git")
    print("3. Copy the agent code to the respective directories in adk_agents/")
    print("4. Run the setup script for each agent according to their README instructions")
    print("5. Import and use the ADK agents in your Node.js application")

if __name__ == "__main__":
    main()