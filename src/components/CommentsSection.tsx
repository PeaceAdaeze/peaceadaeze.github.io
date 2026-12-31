import { useState, FormEvent } from 'react';
import { MessageSquare, Send, Trash2, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { CommentTargetType, useContent } from '../context/ContentContext';

interface CommentsSectionProps {
  targetType: CommentTargetType;
  targetId: string;
}

function formatCommentDate(ms: number): string {
  return new Date(ms).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function CommentsSection({ targetType, targetId }: CommentsSectionProps) {
  const { comments, user, isAdmin, addComment, deleteComment } = useContent();

  const [authorName, setAuthorName] = useState(user?.displayName || '');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const itemComments = comments.filter(
    (c) => c.targetType === targetType && c.targetId === targetId,
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!authorName.trim() || !text.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your name and comment.' });
      return;
    }

    setSubmitting(true);
    try {
      await addComment({
        targetType,
        targetId,
        authorName: authorName.trim(),
        text: text.trim(),
      });
      setText('');
      setFeedback({ type: 'success', text: 'Comment posted!' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to post your comment. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    setFeedback(null);
    setDeletingId(commentId);
    try {
      await deleteComment(commentId);
      setConfirmDeleteId(null);
      setFeedback({ type: 'success', text: 'Comment deleted.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to delete comment.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="pt-6 border-t border-[#1B3527]/10 space-y-5">
      <div className="flex items-center justify-between">
        <h4 className="font-serif text-base sm:text-lg font-bold text-[#1B3527] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#7A5E25]" />
          Comments ({itemComments.length})
        </h4>
      </div>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmit} className="bg-[#EEF1E8]/60 border border-[#1B3527]/12 rounded-2xl p-4 space-y-3">
        <div className="grid grid-cols-1 gap-3">
          <input
            type="text"
            required
            maxLength={80}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your Name *"
            className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1B3527] placeholder-[#6B756B] focus:outline-none focus:border-[#1B3527]"
          />
          <textarea
            required
            rows={3}
            maxLength={1500}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your thoughts or ask a question..."
            className="w-full bg-[#F8F7F0] border border-[#1B3527]/15 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1B3527] placeholder-[#6B756B] focus:outline-none focus:border-[#1B3527]"
          />
        </div>

        {feedback && (
          <div
            className={`text-xs rounded-xl px-3 py-2 flex items-center gap-2 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                : 'bg-red-50 text-red-800 border border-red-300'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#1B3527] hover:bg-[#244634] disabled:opacity-60 text-[#F8F7F0] font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Posting...
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" /> Post Comment
              </>
            )}
          </button>
        </div>
      </form>

      {/* Comments List */}
      {itemComments.length === 0 ? (
        <p className="text-xs text-zinc-500 italic">
          No comments yet. Be the first to share your thoughts!
        </p>
      ) : (
        <div className="space-y-3">
          {itemComments.map((comment) => (
            <div
              key={comment.id}
              className="bg-[#EEF1E8]/50 border border-[#1B3527]/10 rounded-2xl p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#B69A5A]/20 border border-[#B69A5A]/45 text-[#7A5E25] text-xs font-bold flex items-center justify-center shrink-0 uppercase">
                    {comment.authorName.charAt(0) || 'R'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1B3527] truncate">{comment.authorName}</p>
                    <p className="text-[11px] text-zinc-500">{formatCommentDate(comment.createdAtMs)}</p>
                  </div>
                </div>

                {isAdmin && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {confirmDeleteId === comment.id ? (
                      <>
                        <button
                          type="button"
                          disabled={deletingId === comment.id}
                          onClick={() => handleDelete(comment.id)}
                          className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          {deletingId === comment.id ? 'Deleting...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="bg-[#1B3527]/10 hover:bg-[#1B3527]/20 text-[#1B3527] text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(comment.id)}
                        className="text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 border border-red-200 text-[11px] font-semibold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    )}
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-[#252A25] leading-relaxed whitespace-pre-line">
                {comment.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
