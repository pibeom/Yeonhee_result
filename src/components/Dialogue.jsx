import React, { useState } from 'react';
import Modal from 'react-modal';
import './Dialogue.css';

Modal.setAppElement('#root'); // 접근성 문제 방지

const Dialogue = ({ title, item }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={() => setIsOpen(false)}
      shouldCloseOnOverlayClick={false}
      className="modal-content"
      overlayClassName="modal-overlay"
    >
      <div className="card">
        <h2 className="card-title">{title}</h2>
        <div className="card-item">{item}</div>
        {/* <button className="card-button" onClick={() => setIsOpen(false)}>
          닫기
        </button> */}
      </div>
    </Modal>
  );
};

export default Dialogue;
