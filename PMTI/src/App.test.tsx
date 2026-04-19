import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

const SESSION_KEY = 'pmti-session/v1';

// Renders the routed app at a specific path for integration-style navigation tests.
function renderAtPath(path: string): ReturnType<typeof render> {
  return render(
    <MemoryRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }} initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

// Creates a quiz session payload with a partial answer set.
function createSession(answers: Record<string, string>, completedAt: string | null = null, resultCode: string | null = null) {
  return {
    version: 'pmti-v1',
    answers,
    startedAt: '2026-04-19T10:00:00.000Z',
    completedAt,
    resultCode,
  };
}

describe('PMTI app', () => {
  it('renders the long-form homepage and enters the quiz flow', async () => {
    const user = userEvent.setup();
    renderAtPath('/');

    expect(screen.getByRole('heading', { name: 'PMTI 产品经理人格测试' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'PMTI 是什么？' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '常见问题' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '人格总览' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: '开始测试' }));

    expect(await screen.findByText('第 1 / 28 题')).toBeInTheDocument();
    expect(screen.getByTestId('option-a')).toBeInTheDocument();
    expect(screen.getByTestId('option-b')).toBeInTheDocument();
  });

  it('completes all 28 questions and lands on an information-first result page', async () => {
    const user = userEvent.setup();
    renderAtPath('/');

    await user.click(screen.getByRole('link', { name: '开始测试' }));

    for (let index = 0; index < 28; index += 1) {
      await user.click(await screen.findByTestId('option-a'));
    }

    expect(await screen.findByRole('heading', { name: '测试结果' })).toBeInTheDocument();
    expect(screen.getByText(/你测出了/)).toBeInTheDocument();
    expect(screen.getByText(/你差点测成/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '保存人格海报' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '复制结果文案' })).toBeInTheDocument();
  });

  it('restores saved quiz progress from localStorage', () => {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(
        createSession({
          q01: 'a',
          q02: 'b',
        }),
      ),
    );

    renderAtPath('/quiz');

    expect(screen.getByText('第 3 / 28 题')).toBeInTheDocument();
  });

  it('redirects /result to the homepage when no completed session exists', () => {
    renderAtPath('/result');

    expect(screen.getByRole('heading', { name: 'PMTI 产品经理人格测试' })).toBeInTheDocument();
  });

  it('shows only the 14 public personas on /types', () => {
    renderAtPath('/types');

    expect(screen.getByRole('heading', { name: '人格总览' })).toBeInTheDocument();
    expect(screen.getByText('画饼仙')).toBeInTheDocument();
    expect(screen.queryByText('共识法王')).not.toBeInTheDocument();
    expect(screen.queryByText('补天圣手')).not.toBeInTheDocument();
  });

  it('renders a public type detail page', () => {
    renderAtPath('/types/PPTA');

    expect(screen.getByRole('heading', { name: 'PPTA｜画饼仙' })).toBeInTheDocument();
    expect(screen.getByText('高频口头禅')).toBeInTheDocument();
    expect(screen.getByText('适合搭配')).toBeInTheDocument();
  });

  it('redirects /atlas to /types', () => {
    renderAtPath('/atlas');

    expect(screen.getByRole('heading', { name: '人格总览' })).toBeInTheDocument();
  });
});