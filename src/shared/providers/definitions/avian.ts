import { ModelProviderEnum, ModelProviderType } from '../../types'
import { defineProvider } from '../registry'
import Avian from './models/avian'

export const avianProvider = defineProvider({
  id: ModelProviderEnum.Avian,
  name: 'Avian',
  type: ModelProviderType.OpenAI,
  urls: {
    website: 'https://avian.io/',
    apiKey: 'https://avian.io/dashboard',
    docs: 'https://avian.io/docs',
    models: 'https://avian.io/models',
  },
  defaultSettings: {
    apiHost: 'https://api.avian.io/v1',
    models: [
      {
        modelId: 'deepseek/deepseek-v3.2',
        nickname: 'DeepSeek V3.2',
        contextWindow: 164_000,
        maxOutput: 65_000,
        capabilities: ['tool_use'],
      },
      {
        modelId: 'moonshotai/kimi-k2.5',
        nickname: 'Kimi K2.5',
        contextWindow: 131_000,
        maxOutput: 8_000,
        capabilities: ['tool_use'],
      },
      {
        modelId: 'z-ai/glm-5',
        nickname: 'GLM-5',
        contextWindow: 131_000,
        maxOutput: 16_000,
        capabilities: ['tool_use'],
      },
      {
        modelId: 'minimax/minimax-m2.5',
        nickname: 'MiniMax M2.5',
        contextWindow: 1_000_000,
        maxOutput: 1_000_000,
        capabilities: ['tool_use'],
      },
    ],
  },
  createModel: (config) => {
    return new Avian(
      {
        apiKey: config.providerSetting.apiKey || '',
        model: config.model,
        temperature: config.settings.temperature,
        topP: config.settings.topP,
        maxOutputTokens: config.settings.maxTokens,
        stream: config.settings.stream,
      },
      config.dependencies
    )
  },
  getDisplayName: (modelId, providerSettings) => {
    return `Avian API (${providerSettings?.models?.find((m) => m.modelId === modelId)?.nickname || modelId})`
  },
})
