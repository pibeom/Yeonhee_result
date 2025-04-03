import React, { useState } from 'react';
import Modal from 'react-modal';
import './Dialogue.css';

Modal.setAppElement('#root'); // 접근성 문제 방지

const Dialogue = ({ title, item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* 모달 열기 버튼 */}
      <button onClick={() => setIsOpen(true)} className="open-modal-button">
        카드 열기
      </button>

      {/* 모달 */}
      <Modal
        isOpen={isOpen}
        onRequestClose={() => setIsOpen(false)}
        className="modal-content"
        overlayClassName="modal-overlay"
      >
        <div className="card">
          <h2 className="card-title">{title}</h2>
          <div className="card-item">{item}</div>
          <button className="card-button" onClick={() => setIsOpen(false)}>
            닫기
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Dialogue;
